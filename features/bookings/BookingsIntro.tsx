"use client";

import { ArrowUpRight, CalendarDays, Handshake } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface BookingsIntroProps {
  onSetup: () => void;
}

/** C0: first-time intro, shown until the creator starts setting up bookings. */
export function BookingsIntro({ onSetup }: BookingsIntroProps) {
  return (
    <div className="mt-[19px]">
      <Hero onSetup={onSetup} />
      <GetStarted onSetup={onSetup} />
    </div>
  );
}

function Hero({ onSetup }: BookingsIntroProps) {
  return (
    <section
      aria-labelledby="bookings-hero-title"
      className="relative overflow-hidden rounded-2xl bg-surface-inverse px-6 pb-8 pt-10 sm:px-10 lg:h-[404px] lg:rounded-[24px] lg:p-0 lg:pl-14"
    >
      <HeroArt />
      <div className="relative lg:pt-[54px]">
        <p className="text-eyebrow-wide uppercase text-text-inverse-subtle">Bookings · 1:1 calls</p>
        <h2
          id="bookings-hero-title"
          className="mt-[19px] max-w-[11em] text-[28px] leading-9 font-semibold text-text-inverse sm:max-w-none md:text-hero md:leading-[46px]"
        >
          Get paid for your time,
          <br className="hidden md:block" /> and let brands come to you
        </h2>
        <p className="mt-[18px] max-w-[510px] text-body leading-[25px] text-text-inverse-muted">
          Fans book paid video or voice calls with you. Brands book calls to talk collabs. You set the hours and
          prices — and approve every request.
        </p>
        <Button variant="light" size="hero" className="mt-[17px]" onClick={onSetup}>
          Set up bookings
          <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.5} />
        </Button>
        <p className="mt-[18px] text-caption text-[#9695a0]">
          Takes about 3 minutes. Nothing goes live until you share your link.
        </p>
      </div>
    </section>
  );
}

/** Decorative rings, a sample request card and a brand pill. Only drawn where there is room (xl+). */
function HeroArt() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[560px] xl:block">
      {[420, 300, 180].map((size) => (
        <span
          key={size}
          className="absolute rounded-full border-2 border-white/[0.09]"
          style={{ width: size, height: size, right: 185 - size / 2, top: 201 - size / 2 }}
        />
      ))}

      <div
        className="absolute w-[258px] rotate-[3.5deg] rounded-xl bg-surface-raised px-3.5 pb-3 pt-[15px] shadow-elevation-lg"
        style={{ right: 120, top: 130 }}
      >
        <div className="flex items-center gap-2">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-surface-sidebar text-micro-medium text-text-primary">
            P
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[14px] font-semibold leading-4 text-text-strong">Priya Sharma</p>
            <p className="whitespace-nowrap text-micro text-text-secondary">Video · 30 min · Thu 4:00 PM</p>
          </div>
          <p className="self-start text-[14px] font-semibold leading-4 text-text-strong">₹1,500</p>
        </div>
        <div className="mt-3 flex gap-2">
          <span className="flex h-[34px] flex-1 items-center justify-center rounded-md border border-border-default text-button-sm text-text-strong">
            Decline
          </span>
          <span className="flex h-[34px] flex-1 items-center justify-center rounded-md bg-button-primary text-button-sm text-text-inverse">
            Accept
          </span>
        </div>
      </div>

      <div
        className="absolute flex h-[26px] w-[162px] items-center justify-center gap-1.5 rounded-full bg-surface-raised text-micro-medium text-text-strong"
        style={{ right: 104, top: 262 }}
      >
        <Handshake size={13} strokeWidth={1.5} />
        Nike wants a collab call
      </div>
    </div>
  );
}

function GetStarted({ onSetup }: BookingsIntroProps) {
  return (
    <section
      aria-labelledby="get-started-title"
      className="mt-5 overflow-hidden rounded-2xl border border-border-default lg:rounded-[24px]"
    >
      <header className="flex min-h-[53px] flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-border-default px-[28px] py-3 md:h-[53px] md:py-0">
        <h2 id="get-started-title" className="text-eyebrow-wide uppercase text-text-secondary">
          Get started · 2 steps · 1 optional
        </h2>
        <div className="flex shrink-0 items-center gap-1.5 text-small text-text-secondary">
          <span aria-hidden="true" className="h-1 w-7 rounded-full bg-border-default" />
          <span aria-hidden="true" className="h-1 w-7 rounded-full bg-border-default" />
          <span className="ml-1.5">0 of 2 done</span>
        </div>
      </header>

      <ol className="grid md:grid-cols-2">
        <li className="px-7 pb-[27px] pt-6">
          <StepBadge>1</StepBadge>
          <h3 className="mt-2.5 text-step-title text-text-strong">Set your hours &amp; prices</h3>
          <p className="mt-[9px] text-body-sm text-text-secondary">
            Pick when people can book you and what each call costs — all on one page.
          </p>
          <Button size="cta" className="mt-[25px]" onClick={onSetup}>
            <CalendarDays aria-hidden="true" size={14} strokeWidth={1.5} />
            Set hours &amp; prices
          </Button>
        </li>
        <li className="border-t border-border-subtle px-7 pb-[27px] pt-6 md:border-l md:border-t-0">
          <StepBadge>2</StepBadge>
          <h3 className="mt-2.5 flex items-center gap-2 text-step-title text-text-strong">
            Let AI take brand calls
            <span className="rounded-full bg-surface-sidebar px-[9px] py-[3px] text-chip font-medium text-text-primary">
              Optional
            </span>
          </h3>
          <p className="mt-[9px] text-body-sm text-text-secondary">
            Your AI agent talks in your voice, finds out budget and timeline, and sends you a summary.
          </p>
        </li>
      </ol>
    </section>
  );
}

function StepBadge({ children }: { children: string }) {
  return (
    <span className="flex size-[29px] items-center justify-center rounded-md bg-surface-sidebar text-caption-medium text-text-primary">
      {children}
    </span>
  );
}
