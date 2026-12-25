"use client";

import React, { useState, useEffect } from "react";
import { getDisplayAvatarUrl, getUserInitials } from "@/lib/avatar";

interface UserAvatarProps {
  name?: string | null;
  avatar?: string | null;
  className?: string;
  textClassName?: string;
  alt?: string;
}

export default function UserAvatar({
  name,
  avatar,
  className = "h-8 w-8",
  textClassName = "text-xs font-mono font-bold",
  alt,
}: UserAvatarProps) {
  const displayUrl = getDisplayAvatarUrl(avatar);
  const [failed, setFailed] = useState(false);

  // Reset image error state whenever the avatar URL changes (e.g., new upload)
  useEffect(() => {
    setFailed(false);
  }, [displayUrl]);

  const showImage = Boolean(displayUrl && !failed);
  const initials = getUserInitials(name);

  return (
    <span
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 select-none ${className}`}
    >
      <span className={`leading-none tracking-tight ${textClassName}`}>
        {initials}
      </span>
      {showImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={displayUrl as string}
          alt={alt || (name ? `${name} profile photo` : "User profile photo")}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </span>
  );
}
