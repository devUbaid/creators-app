"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { CaretRightIcon, CaretDownIcon, CaretUpIcon, SignOutIcon } from "@phosphor-icons/react/ssr";
import { cn } from "@/lib/cn";
import { useLeaveGuard } from "@/store/leaveGuardStore";
import { endServerSession, signOutState } from "@/features/auth/session";
import { formatPhone } from "@/lib/phone";
import { useSession } from "@/store/sessionStore";
import { Avatar } from "./Avatar";
import { NAV_GROUPS } from "./nav";

interface SidebarProps {
  onNavigate?: () => void;
}

// ask before leaving if there are unsaved changes
function useGuardedLink(onNavigate?: () => void) {
  return (href: string) => (event: ReactMouseEvent<HTMLAnchorElement>) => {
    const { dirty, requestLeave } = useLeaveGuard.getState();
    if (dirty && requestLeave) {
      event.preventDefault();
      requestLeave(href);
      return;
    }
    onNavigate?.();
  };
}

function isActive(pathname: string, href: string) {
  if (href === "/dashboard") return pathname === "/dashboard";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const guarded = useGuardedLink(onNavigate);
  return (
    <div className="flex h-full w-full flex-col bg-surface-sidebar pb-[25px] pl-[21px] pr-5 pt-[25px] short:pb-3.5 short:pt-4 shorter:pb-2.5 shorter:pt-3">
      <Link
        href="/dashboard"
        onClick={guarded("/dashboard")}
        className="flex items-center gap-2 rounded-sm text-button-lg text-text-strong"
      >
        <span aria-hidden="true" className="size-6 rounded-sm bg-surface-inverse" />
        Creators.app
      </Link>

      <nav aria-label="Main" className="mt-[23px] flex-1 overflow-y-auto short:mt-4 shorter:mt-2.5">
        <WebsiteCard onNavigate={onNavigate} />
        {NAV_GROUPS.map((group, index) => (
          <div key={group.label} className={cn(index === 0 ? "mt-[23px]" : "mt-[22px]", "short:mt-3 shorter:mt-1.5")}>
            <p className="h-4 pl-2.5 text-overline uppercase text-text-placeholder">
              {group.label}
            </p>
            <ul className="mt-[9px] flex flex-col gap-[2.5px] short:mt-1 short:gap-px shorter:mt-0.5 shorter:gap-0">
              {group.items.map((item) => {
                const active = isActive(pathname, item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={guarded(item.href)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-[9px] rounded-md border pl-[10px] pr-[9px] text-nav text-text-primary transition-colors short:h-9 shorter:h-[30px] shorter:text-[14px]",
                        active
                          ? "h-11 border-border-default bg-surface-raised"
                          : "h-[42px] border-transparent hover:bg-surface-hover",
                      )}
                    >
                      <Icon aria-hidden="true" size={16} className="shrink-0" />
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.badge ? (
                        <span className="flex size-[18px] items-center justify-center rounded-full bg-surface-badge text-micro-medium text-text-inverse">
                          <span className="sr-only">{item.badge} new</span>
                          <span aria-hidden="true">{item.badge}</span>
                        </span>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <UserCard />
    </div>
  );
}

function WebsiteCard({ onNavigate }: { onNavigate?: () => void }) {
  const user = useSession((state) => state.user);
  const guarded = useGuardedLink(onNavigate);
  return (
    <div>
      <p className="h-4 text-overline uppercase text-text-placeholder">
        Your website
      </p>
      <Link
        href="/onboarding/website"
        onClick={guarded("/onboarding/website")}
        className="mt-[15px] flex h-14 short:mt-2 short:h-12 shorter:mt-1.5 shorter:h-10 items-center gap-[10px] rounded-md border border-border-default bg-surface-raised px-[11px] transition-colors hover:bg-surface-hover"
      >
        <Avatar
          firstName={user?.firstName ?? ""}
          lastName={user?.lastName ?? ""}
          src={user?.avatarUrl}
        />
        <span className="min-w-0 flex-1 truncate font-account text-[13px] font-medium leading-[18px] text-text-primary">
          creators.app/{user?.username}
        </span>
        <CaretRightIcon aria-hidden="true" size={16} className="shrink-0 text-text-secondary" />
      </Link>
    </div>
  );
}

function UserCard() {
  const user = useSession((state) => state.user);
  const signOut = useSession((state) => state.signOut);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (!user) return null;

  return (
    <div ref={rootRef} className="relative mt-4 short:mt-2 shorter:mt-1.5">
      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute inset-x-0 bottom-[calc(100%+6px)] animate-fade-in rounded-md border border-border-default bg-surface-raised p-1 shadow-elevation-md"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              signOutState.leaving = true;
              void endServerSession();
              signOut();
              router.replace("/");
            }}
            className="flex h-9 w-full items-center gap-2 rounded-sm px-2.5 text-body-sm text-text-primary hover:bg-surface-hover"
          >
            <SignOutIcon aria-hidden="true" size={16} />
            Sign out
          </button>
        </div>
      ) : null}
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((value) => !value)}
        className="flex h-[63px] short:h-14 shorter:h-[46px] w-full items-center justify-between rounded-md border border-border-default bg-surface-raised px-[10px] text-left transition-colors hover:bg-surface-hover"
      >
        <Avatar firstName={user.firstName} lastName={user.lastName} src={user.avatarUrl} />
        <span className="w-[130px] min-w-0 font-account">
          <span className="block truncate text-[14px] font-semibold leading-6 text-text-primary">
            {user.firstName} {user.lastName}
          </span>
          <span className="mt-px block overflow-hidden whitespace-nowrap text-[11px] leading-4 text-text-placeholder">
            {user.email || formatPhone(user.phone ?? "")}
          </span>
        </span>
        <span aria-hidden="true" className="flex shrink-0 flex-col gap-px text-text-secondary">
          <CaretUpIcon size={16} />
          <CaretDownIcon size={16} />
        </span>
      </button>
    </div>
  );
}
