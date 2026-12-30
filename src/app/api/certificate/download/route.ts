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
              "Criterion 2 incomplete: An active BEENEXT> Plus membership is required to download your completion certificate.",
          },
          { status: 403 }
        );
      }
    }

    if (!certOrder) {
      const orderNumber = `BN-CERT-${Date.now().toString().slice(-6)}-${Math.floor(
        100 + Math.random() * 900
      )}`;
      const permanentName = (user.name || "BEENEXT> Scholar").trim();

      try {
        certOrder = await prisma.certificateOrder.create({
          data: {
            userId: user.id,
            certificateUserKey: user.id,
            orderNumber,
            customerName: permanentName,
            customerEmail: user.email,
            status: "CONFIRMED",
            deliveryStatus: "ISSUED",
          },
        });
      } catch (createErr: unknown) {
        // Handle concurrent first-download race condition using the unique certificateUserKey
        const code = (createErr as { code?: string })?.code;
        if (code === "P2002") {
          certOrder = await prisma.certificateOrder.findFirst({
            where: {
              userId: user.id,
              status: "CONFIRMED",
            },
            orderBy: { createdAt: "desc" },
          });
        }
        if (!certOrder) {
          throw createErr;
        }
      }

      if (!user.certificateClaimedAt) {
        await prisma.user.update({
          where: { id: user.id },
          data: { certificateClaimedAt: new Date() },
        });
      }
    }

    // Use the permanently stored certificate recipient name, certificate ID, and original issue date
    // (never overwrite a previously issued certificate with the user's mutable live profile name)
    const recipientName =
      certOrder.customerName.trim() || user.name?.trim() || "BEENEXT> Scholar";

    const pdfBytes = await generateBeeNextCertificatePdf({
      recipientName,
      certificateId: certOrder.orderNumber,
      issuedAt: certOrder.createdAt,
      verificationBaseUrl: process.env.NEXT_PUBLIC_APP_URL,
    });

    const safeFilename = `BeeNext-Certificate-${recipientName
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
