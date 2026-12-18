import { cn } from "@/lib/cn";

export function initials(first: string, last: string) {
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase() || "?";
}

interface AvatarProps {
  firstName: string;
  lastName: string;
  src?: string;
  className?: string;
}

/** 32px dark circle with initials (or the uploaded photo), used by the sidebar. */
export function Avatar({ firstName, lastName, src, className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-avatar font-account text-[12px] font-semibold tracking-[0.12px] text-text-inverse",
        className,
      )}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element -- data URL from the avatar crop, nothing to optimise
        <img src={src} alt="" className="size-full object-cover" />
      ) : (
        initials(firstName, lastName)
      )}
    </span>
  );
}
