import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { isUserActivePlus } from "@/lib/membership";
import { generateBeeNextCertificatePdf } from "@/lib/certificatePdf";
import { ProgressStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getCurrentUser();
    if (!session) {
      return NextResponse.json(
        { error: "Authentication required to download certificate." },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        membershipType: true,
        membershipExpiresAt: true,
        certificateClaimedAt: true,
      },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    // Check or retrieve existing certificate record (one certificate per user)
    let certOrder = await prisma.certificateOrder.findFirst({
      where: {
        userId: user.id,
        status: "CONFIRMED",
      },
      orderBy: { createdAt: "desc" },
    });

    const isPreviouslyIssued = Boolean(user.certificateClaimedAt || certOrder);

    const totalProblems =
      (await prisma.problem.count({ where: { isPublished: true } })) || 500;
    const completedProblems = await prisma.userProgress.count({
      where: {
        userId: user.id,
        status: ProgressStatus.COMPLETED,
        problem: { isPublished: true },
      },
    });

    const is85Completed =
      totalProblems > 0 && completedProblems / totalProblems >= 0.85;
    const isActivePlus = isUserActivePlus(user);

    // Server-side strict verification of both requirements for new certificates
    if (!isPreviouslyIssued) {
      const requiredProblems = Math.ceil(totalProblems * 0.85);
      if (!is85Completed) {
        return NextResponse.json(
          {
            error: `Criterion 1 incomplete: You have solved ${completedProblems}/${totalProblems} problems. 85% completion (${requiredProblems}+ problems) is required.`,
          },
          { status: 403 }
        );
      }

      if (!isActivePlus) {
        return NextResponse.json(
          {
            error:
              "Criterion 2 incomplete: An active BeeNext Plus membership is required to download your completion certificate.",
          },
          { status: 403 }
        );
      }
    }

    if (!certOrder) {
      const orderNumber = `BN-CERT-${Date.now().toString().slice(-6)}-${Math.floor(
        100 + Math.random() * 900
      )}`;

      certOrder = await prisma.certificateOrder.create({
        data: {
          userId: user.id,
          orderNumber,
          customerName: user.name,
          customerEmail: user.email,
          status: "CONFIRMED",
          deliveryStatus: "ISSUED",
        },
      });

      if (!user.certificateClaimedAt) {
        await prisma.user.update({
          where: { id: user.id },
          data: { certificateClaimedAt: new Date() },
        });
      }
    }

    // Preserve the original issue date from the certificate record
    const pdfBytes = await generateBeeNextCertificatePdf({
      recipientName: user.name || "Software Engineer",
      certificateId: certOrder.orderNumber,
      issuedAt: certOrder.createdAt,
      verificationBaseUrl: process.env.NEXT_PUBLIC_APP_URL,
    });

    const safeFilename = `BeeNext-Certificate-${(user.name || "achievement")
      .replace(/[^a-zA-Z0-9_-]/g, "_")
      .slice(0, 30)}.pdf`;

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Length": String(pdfBytes.byteLength),
        "Content-Disposition": `attachment; filename="${safeFilename}"`,
        "Cache-Control": "private, no-cache, no-store, must-revalidate",
        Pragma: "no-cache",
        Expires: "0",
      },
    });
  } catch (error) {
    console.error("Certificate download error:", error);
    return NextResponse.json(
      { error: "Failed to generate certificate PDF." },
      { status: 500 }
    );
  }
}
