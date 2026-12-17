"use client";

import { useRef } from "react";
import Image from "next/image";
import { PlusIcon, UserIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

export const MAX_AVATAR_BYTES = 5 * 1024 * 1024;
const ACCEPTED = ["image/png", "image/jpeg"];

/** Returns an error message when the file can't be used as an avatar, otherwise null. */
export function validateAvatarFile(file: File): string | null {
  if (!ACCEPTED.includes(file.type)) return "This file type isn't supported. Please use a PNG or JPG under 5MB.";
  if (file.size > MAX_AVATAR_BYTES) return "This file is too large. Please use a PNG or JPG under 5MB.";
  return null;
}

interface AvatarUploadProps {
  avatarUrl: string;
  invalid: boolean;
  /** Id of the element that describes the current error (read by assistive tech). */
  describedBy?: string;
  onFile: (file: File) => void;
}

/** Round avatar with a "+" badge; a click opens the file picker. Once set it shows the photo and a "Replace Photo" link. */
export function AvatarUpload({ avatarUrl, invalid, describedBy, onFile }: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const open = () => inputRef.current?.click();

  return (
    <div className={cn("mx-auto flex flex-col", avatarUrl ? "w-[90px] items-start" : "items-center")}>
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = ""; // allow picking the same file again
          if (file) onFile(file);
        }}
      />
      {avatarUrl ? (
        <>
          <button
            type="button"
            onClick={open}
            aria-label="Replace profile photo"
            className="block size-[85px] overflow-hidden rounded-full"
          >
            <Image src={avatarUrl} alt="Your profile photo" width={85} height={85} unoptimized className="size-full object-cover" />
          </button>
          <button
            type="button"
            onClick={open}
            className="mt-[9px] w-full whitespace-nowrap rounded-sm text-center text-link-sm text-text-secondary underline underline-offset-[3px]"
          >
            Replace Photo
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={open}
          aria-label="Add profile photo"
          aria-describedby={describedBy}
          className={cn(
            "relative flex size-[90px] items-center justify-center rounded-full bg-surface-placeholder text-[#808080]",
            invalid && "border-2 border-border-error-soft",
          )}
        >
          <UserIcon size={40} />
          <span className="absolute bottom-0 right-0 flex size-[22px] items-center justify-center rounded-full bg-text-primary text-white">
            <PlusIcon size={8} />
          </span>
        </button>
      )}
    </div>
  );
}
