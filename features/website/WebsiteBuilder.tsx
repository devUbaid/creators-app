"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CardIcon, ImageIcon, LinkIcon } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { sendJson } from "@/lib/api";
import { cn } from "@/lib/cn";
import { useRequireAuth } from "@/features/auth/useRequireAuth";
import { useSession, type SiteColor, type SiteFont, type SiteTheme } from "@/store/sessionStore";
import { useToast } from "@/store/toastStore";
import { previewFontClasses } from "./fonts";
import { ScaledPreview } from "./ScaledPreview";
import { SITE_COLORS, SITE_FONTS } from "./themes";

const BENEFITS = [
  { icon: ImageIcon, text: "Post exclusive content for your subscribers" },
  { icon: CardIcon, text: "Sell memberships & one-off unlocks" },
  { icon: LinkIcon, text: "Replace every other bio link with this one" },
];

/** 3g — "Here's your website": live preview of the creator site plus colour / font pickers. */
export function WebsiteBuilder() {
  const { user, ready } = useRequireAuth();
  const router = useRouter();
  const saved = useSession((state) => state.site);
  const setSite = useSession((state) => state.setSite);
  const showToast = useToast((state) => state.show);
  // Local picks win; until the user touches a picker we show what is saved (the saved value is only
  // known after the persisted session has been read, so it can't seed useState).
  const [picked, setPicked] = useState<Partial<SiteTheme>>({});
  const color: SiteColor = picked.color ?? saved.color;
  const font: SiteFont = picked.font ?? saved.font;

  if (!ready || !user) return null;

  const accent = SITE_COLORS.find((item) => item.id === color)!.cssVar;
  const fontFamily = SITE_FONTS.find((item) => item.id === font)!.cssVar;

  function finish() {
    setSite({ color, font });
    void sendJson("/api/auth/site", "PUT", { color, font }).then((ok) => {
      if (!ok) showToast("Couldn’t save your website’s look. Please try again.");
    });
    router.push("/dashboard/bookings");
  }

  return (
    <main className={cn("min-h-screen bg-white px-4 pb-20 pt-[41px] sm:px-6", previewFontClasses)}>
      <header className="text-center">
        <h1 className="text-heading-xl text-text-primary">Here&apos;s your website</h1>
        <p className="mt-[2px] text-lead text-text-secondary">Preview and customize the look — you can always change this later.</p>
      </header>

      <div className="mx-auto mt-[41px] max-w-[1344px] min-[1392px]:px-0">
        <div className="grid max-w-[1335px] grid-cols-[minmax(0,1fr)] gap-[23px] lg:grid-cols-[minmax(0,800fr)_minmax(0,512fr)]">
          <ScaledPreview username={user.username} accent={accent} fontFamily={fontFamily} />

          <div className="flex flex-col gap-[13px] lg:pt-1">
            <section
              aria-labelledby="customize-title"
              className="rounded-2xl border border-border-default bg-surface-raised px-7 pb-8 pt-[25px] shadow-elevation-md lg:h-[574px]"
            >
              <h2 id="customize-title" className="text-heading-md text-text-primary">
                Make it yours
              </h2>
              <p className="mt-[22px] text-picker-copy text-text-secondary">Pick a look for your site. You can change this anytime.</p>

              <fieldset className="mt-5">
                <legend className="text-caption-medium text-text-secondary">Color</legend>
                <div className="mt-[22px] flex gap-4">
                  {SITE_COLORS.map((item) => (
                    <label key={item.id} className="group flex w-12 cursor-pointer flex-col items-center">
                      <input
                        type="radio"
                        name="site-color"
                        value={item.id}
                        checked={color === item.id}
                        onChange={() => setPicked((current) => ({ ...current, color: item.id }))}
                        className="peer sr-only"
                      />
                      <span className="flex size-12 items-center justify-center rounded-full border-2 border-transparent transition-colors peer-checked:border-text-strong peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-border-focus">
                        <span className="size-9 rounded-full" style={{ backgroundColor: item.cssVar }} />
                      </span>
                      <span className="mt-[5px] text-micro text-text-secondary">{item.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mt-5">
                <legend className="text-caption-medium text-text-secondary">Font</legend>
                <div className="mt-[22px] flex flex-col gap-2.5">
                  {SITE_FONTS.map((item) => (
                    <label key={item.id} className="cursor-pointer">
                      <input
                        type="radio"
                        name="site-font"
                        value={item.id}
                        checked={font === item.id}
                        onChange={() => setPicked((current) => ({ ...current, font: item.id }))}
                        className="peer sr-only"
                      />
                      <span
                        className="flex h-[45px] items-center gap-3 rounded-md border border-border-default bg-surface-muted px-[15px] text-text-primary transition-colors peer-checked:border-2 peer-checked:border-text-strong peer-checked:px-3.5 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-border-focus"
                        style={{ fontFamily: item.cssVar }}
                      >
                        <span className="text-[18px] leading-6">Aa</span>
                        <span className="text-[14px] leading-5">{item.label}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </section>

            <ul className="flex flex-col gap-[18px] rounded-2xl border border-border-default bg-surface-raised px-7 pb-[37px] pt-[25px] shadow-elevation-md">
              {BENEFITS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3.5 text-[16.65px] leading-6 text-text-secondary">
                  <Icon size={19} className="-mx-[1.5px] shrink-0 text-text-secondary" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-[42px] flex flex-wrap gap-[18px]">
          <Button variant="accent" size="roomy" className="h-16 w-[278px] max-w-full rounded-md" onClick={finish}>
            Complete Building the Website
          </Button>
          <Button
            variant="outline"
            size="roomy"
            className="h-16 w-[217px] max-w-full rounded-md bg-surface-subtle"
            onClick={() => router.push("/dashboard/bookings")}
          >
            Skip to Dashboard
          </Button>
        </div>
      </div>
    </main>
  );
}
