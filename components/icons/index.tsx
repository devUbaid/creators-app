import type { ComponentProps, SVGProps } from "react";
import {
  ArrowLeftIcon as PhArrowLeftIcon,
  CaretDownIcon,
  CreditCardIcon,
  DeviceMobileIcon,
  EnvelopeIcon,
  EyeIcon as PhEyeIcon,
  ImageIcon as PhImageIcon,
  LinkSimpleIcon,
  PaperPlaneTiltIcon,
  PushPinIcon,
  SealCheckIcon,
  WarningIcon as PhWarningIcon,
} from "@phosphor-icons/react/ssr";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };
type PhosphorProps = ComponentProps<typeof PhEyeIcon>;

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

/* Line icons: Phosphor, the set the Figma file uses. */

export function PhoneIcon({ size = 16, ...props }: PhosphorProps) {
  return <DeviceMobileIcon size={size} aria-hidden="true" {...props} />;
}

export function MailIcon({ size = 16, ...props }: PhosphorProps) {
  return <EnvelopeIcon size={size} aria-hidden="true" {...props} />;
}

export function WarningIcon({ size = 14, ...props }: PhosphorProps) {
  return <PhWarningIcon size={size} aria-hidden="true" {...props} />;
}

export function ArrowLeftIcon({ size = 16, ...props }: PhosphorProps) {
  return <PhArrowLeftIcon size={size} aria-hidden="true" {...props} />;
}

export function EyeIcon({ size = 22, ...props }: PhosphorProps) {
  return <PhEyeIcon size={size} aria-hidden="true" {...props} />;
}

export function PlusIcon({ size = 8, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" {...base(size, props)}>
      <path d="M4 .8v6.4M.8 4h6.4" />
    </svg>
  );
}

export function ImageIcon({ size = 16, ...props }: PhosphorProps) {
  return <PhImageIcon size={size} aria-hidden="true" {...props} />;
}

export function CardIcon({ size = 16, ...props }: PhosphorProps) {
  return <CreditCardIcon size={size} aria-hidden="true" {...props} />;
}

export function LinkIcon({ size = 16, ...props }: PhosphorProps) {
  return <LinkSimpleIcon size={size} aria-hidden="true" {...props} />;
}

export function PinIcon({ size = 8, ...props }: PhosphorProps) {
  return <PushPinIcon size={size} aria-hidden="true" {...props} />;
}

export function VerifiedIcon({ size = 9, ...props }: PhosphorProps) {
  return <SealCheckIcon size={size} aria-hidden="true" {...props} />;
}

export function SendIcon({ size = 8, ...props }: PhosphorProps) {
  return <PaperPlaneTiltIcon size={size} aria-hidden="true" {...props} />;
}

export function ChevronDownIcon({ size = 8, ...props }: PhosphorProps) {
  return <CaretDownIcon size={size} aria-hidden="true" {...props} />;
}

/** Empty-avatar silhouette (head + shoulders), 3f. Drawn in a 40×40 box with a 4px stroke. */
export function UserIcon({ size = 40, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={4}
      strokeLinejoin="round"
      {...base(size, props)}
    >
      <circle cx="20" cy="10.9" r="7.6" />
      <path d="M7 37v-4.5c0-5.3 5.8-8.3 13-8.3s13 3 13 8.3V37Z" />
    </svg>
  );
}
