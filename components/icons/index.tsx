import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(size: number | undefined, props: SVGProps<SVGSVGElement>) {
  return { width: size, height: size, "aria-hidden": true, focusable: false, ...props } as SVGProps<SVGSVGElement>;
}

export function GoogleIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base(size, props)}>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export function AppleIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base(size, props)}>
      <path
        fill="currentColor"
        d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
      />
    </svg>
  );
}

/* Outline icons — 1.5px stroke, drawn to match the Figma line icons. */
function stroke(size: number | undefined, props: SVGProps<SVGSVGElement>) {
  return {
    ...base(size, props),
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.25,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
}

export function PhoneIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)}>
      <rect x="4.25" y="1.75" width="7.5" height="12.5" rx="1.5" />
      <path d="M7 12h2" />
    </svg>
  );
}

export function MailIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)}>
      <rect x="1.75" y="3.25" width="12.5" height="9.5" rx="1.5" />
      <path d="m2.25 4.5 5.75 4.25L13.75 4.5" />
    </svg>
  );
}

export function WarningIcon({ size = 14, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)}>
      <path d="M8 2.25 14.25 13H1.75L8 2.25Z" />
      <path d="M8 6.5v3" />
      <path d="M8 11.25h.01" />
    </svg>
  );
}

export function ArrowLeftIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)}>
      <path d="M14 8H2.25M6.5 3.75 2.25 8l4.25 4.25" />
    </svg>
  );
}

export function EyeIcon({ size = 22, ...props }: IconProps) {
  return (
    <svg {...base(size, props)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.25 12S5.6 5.75 12 5.75 21.75 12 21.75 12 18.4 18.25 12 18.25 2.25 12 2.25 12Z" />
      <circle cx="12" cy="12" r="2.75" />
    </svg>
  );
}


/** Empty-avatar silhouette (head + shoulders), 3f. Drawn in a 40×40 box with a 3px stroke. */
export function UserIcon({ size = 40, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinejoin="round"
      {...base(size, props)}
    >
      <circle cx="20" cy="10.5" r="7.5" />
      <path d="M6.5 36.5V31c0-5.5 6-8.5 13.5-8.5S33.5 25.5 33.5 31v5.5Z" />
    </svg>
  );
}

export function PlusIcon({ size = 8, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" {...base(size, props)}>
      <path d="M4 .8v6.4M.8 4h6.4" />
    </svg>
  );
}

/** Picture glyph used at both ends of the crop zoom slider. */
export function ImageIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)}>
      <rect x="1.75" y="2.75" width="12.5" height="10.5" rx="1.75" />
      <circle cx="5.5" cy="6.25" r="1" />
      <path d="m2 12 3.75-3.5 2.5 2.25 2-1.75L14 11.5" />
    </svg>
  );
}

export function CardIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)}>
      <rect x="1.75" y="3" width="12.5" height="10" rx="1.75" />
      <path d="M1.75 6.5h12.5M4.5 10.25h2.25" />
    </svg>
  );
}

export function LinkIcon({ size = 16, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)}>
      <path d="M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2.1-2.1a2.75 2.75 0 0 0-3.9-3.9l-.6.6" />
      <path d="M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2.1 2.1a2.75 2.75 0 0 0 3.9 3.9l.6-.6" />
    </svg>
  );
}

export function PinIcon({ size = 8, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)} strokeWidth={1.4}>
      <path d="m9.5 1.75 4.75 4.75-1.5.75-2 2 .25 2.5-1 1L6.25 9.75 2.5 13.5M6.25 9.75l-1.5-1.5 1-1 2.5.25 2-2 .75-1.5Z" />
    </svg>
  );
}

export function VerifiedIcon({ size = 9, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)} strokeWidth={1.3}>
      <path d="M8 1.5 9.6 2.7l2 .1.7 1.9 1.4 1.3-.5 1.9.5 1.9-1.4 1.3-.7 1.9-2 .1L8 14.5l-1.6-1.2-2-.1-.7-1.9-1.4-1.3.5-1.9-.5-1.9 1.4-1.3.7-1.9 2-.1L8 1.5Z" />
      <path d="m5.6 8.1 1.7 1.7 3.1-3.3" />
    </svg>
  );
}

export function SendIcon({ size = 8, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)} strokeWidth={1.3}>
      <path d="M14 2 7 9M14 2l-4.5 12-2.5-5-5-2.5L14 2Z" />
    </svg>
  );
}

export function ChevronDownIcon({ size = 8, ...props }: IconProps) {
  return (
    <svg {...stroke(size, props)} strokeWidth={1.6}>
      <path d="m4 6 4 4 4-4" />
    </svg>
  );
}
