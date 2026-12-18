import type { ReactNode } from "react";
import Image from "next/image";
import { PhoneIcon, VideoCameraIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/cn";
import type { CallKind } from "@/types/bookings";

/**
 * Small round avatar: a portrait when there is one (C1 request cards and upcoming rows), otherwise the initial on a
 * light disc (dark disc on the dark next-call card).
 */
export function InitialAvatar({
  name,
  photo,
  size = 24,
  tone = "light",
  className,
}: {
  name: string;
  photo?: string;
  size?: number;
  tone?: "light" | "dark";
  className?: string;
}) {
  if (photo) {
    return <Image src={photo} alt="" width={size} height={size} className={cn("shrink-0 rounded-full", className)} />;
  }

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, fontSize: size >= 40 ? 15 : 11 }}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full",
        size >= 40 ? "font-semibold" : "font-medium",
        tone === "light" ? "bg-surface-sidebar text-text-primary" : "bg-surface-inverse-raised text-text-inverse",
        className,
      )}
    >
      {name.charAt(0)}
    </span>
  );
}

export function CallKindIcon({ kind, size = 14, className }: { kind: CallKind; size?: number; className?: string }) {
  const Icon = kind === "video" ? VideoCameraIcon : PhoneIcon;
  return <Icon aria-hidden="true" size={size} className={cn("shrink-0", className)} />;
}

/** Grey count bubble next to a section title ("NEEDS YOUR RESPONSE 2"). */
export function CountPill({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-[22px] min-w-[23px] items-center justify-center rounded-full bg-surface-sidebar px-2 text-chip text-text-primary">
      {children}
    </span>
  );
}

export function SectionHeading({ children, count }: { children: ReactNode; count: number }) {
  return (
    <h2 className="flex items-center gap-2 text-overline uppercase text-text-secondary">
      {children}
      <CountPill>{count}</CountPill>
    </h2>
  );
}
