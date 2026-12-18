import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { ChevronDownIcon, ImageIcon, PinIcon, SendIcon, VerifiedIcon } from "@/components/icons";

/**
 * Static miniature of the creator site shown in the 3g browser frame (sample content from the design).
 * Everything is positioned in the frame's 798 × 720 content box, measured from the Figma export,
 * and is decorative: it is hidden from assistive tech and not focusable.
 */

const at = (left: number, top: number, width?: number, height?: number): CSSProperties => ({ left, top, width, height });

function Tile({
  className,
  style,
  iconSize = 13,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  iconSize?: number;
  children?: ReactNode;
}) {
  return (
    <div className={`flex items-center justify-center bg-[#d0cecb] ${className ?? ""}`} style={style}>
      {children ?? <ImageIcon size={iconSize} className="text-[#4a4850]" />}
    </div>
  );
}

function Button({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span
      className={`absolute flex items-center justify-center rounded-md whitespace-nowrap ${className ?? ""}`}
      style={style}
    >
      {children}
    </span>
  );
}

export function SitePreview({ username }: { username: string }) {
  return (
    <div className="relative h-[763px] w-[800px] overflow-hidden rounded-2xl border border-border-default bg-white shadow-[0_4px_24px_0_rgb(0_0_0/0.04)]">
      <div className="relative h-full w-full" style={{ fontFamily: "var(--preview-font)" }}>
        {/* browser chrome */}
        <div className="absolute inset-x-0 top-0 h-[43px] bg-surface-muted">
          {[15, 31, 47].map((left) => (
            <span key={left} className="absolute top-[17px] size-2 rounded-full bg-[#d1d1d1]" style={{ left }} />
          ))}
          <span
            className="absolute flex h-6 w-[134px] items-center rounded-full bg-white pl-[13px] text-[12.3px] leading-4 text-text-secondary"
            style={at(63, 9)}
          >
            creators.app/{username}
          </span>
        </div>

        {/* site nav */}
        <div className="absolute inset-x-0 top-[43px] h-10 border-b border-[#f0eff2] bg-white">
          <span className="absolute text-[9px] font-bold leading-[11px] text-text-primary" style={{ left: 21, top: 15 }}>
            Home
            <span className="absolute inset-x-0 -bottom-[3px] h-0.5 bg-[#8a8a94]" />
          </span>
          <span className="absolute text-[9px] leading-[11px] text-text-secondary" style={{ left: 64, top: 15 }}>
            Exclusive
          </span>
          <span className="absolute text-[8.5px] font-medium leading-[11px] text-text-primary" style={{ left: 656, top: 19 }}>
            Log In
          </span>
          <Button className="bg-[var(--accent)] text-[8.5px] font-semibold text-white" style={at(694, 8, 46, 28)}>
            Join
          </Button>
          <span className="absolute flex size-[19px] items-center justify-center rounded-full bg-[#f5f5f5] text-text-secondary" style={{ left: 749, top: 11 }}>
            <SendIcon size={9} />
          </span>
        </div>

        {/* left: profile card */}
        <div className="absolute rounded-xl bg-surface-muted" style={at(43, 110, 211, 342)}>
          <div className="absolute inset-x-0 top-0 h-[220px] overflow-hidden rounded-xl bg-[#1b1919]">
            <Image src="/images/preview-hero.png" alt="" width={211} height={190} priority className="block h-[190px] w-[211px] max-w-none" />
          </div>
          <Image
            src="/images/preview-avatar.png"
            alt=""
            width={55}
            height={55}
            className="absolute size-[59px] rounded-full border-2 border-[var(--accent)] bg-white object-cover"
            style={{ left: 76, top: 190 }}
          />
          <p className="absolute inset-x-0 flex items-center justify-center gap-1 text-[12px] font-semibold leading-4 text-text-primary" style={{ top: 253 }}>
            Maya Chen <VerifiedIcon size={10} className="text-text-tertiary" />
          </p>
          <p className="absolute inset-x-0 whitespace-nowrap text-center text-[7.7px] leading-[10px] text-text-tertiary" style={{ top: 278 }}>
            Yoga teacher &amp; wellness coach · slow living
            <br />
            advocate. Sharing what&apos;s helping me build a life that
            <br />
            feels good, one mindful step at a time <span className="font-semibold text-[var(--accent)]">see more</span>
          </p>
          <Button className="bg-[var(--accent)] text-[8.5px] font-medium text-white" style={at(12, 315, 91, 27)}>
            Send Enquiry
          </Button>
          <Button className="bg-white text-[8.5px] font-medium text-text-primary gap-1" style={at(109, 315, 89, 27)}>
            Connect <ChevronDownIcon size={8} className="text-text-tertiary" />
          </Button>
        </div>

        {/* left: highlights */}
        <div className="absolute overflow-hidden rounded-xl bg-surface-muted" style={at(43, 465, 211, 80)}>
          <span className="absolute text-[9.5px] font-semibold leading-3 text-text-primary" style={{ left: 7, top: 8 }}>
            Highlights
          </span>
          {["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"].map((label, index) => (
            <div key={label} className="absolute w-[33px]" style={{ left: 7 + index * 37, top: 29 }}>
              <span
                className="block size-[33px] rounded-lg"
                style={{
                  backgroundColor: "#f4f4f4",
                  backgroundImage: "conic-gradient(#ebebeb 25%, transparent 0 50%, #ebebeb 0 75%, transparent 0)",
                  backgroundSize: "6px 6px",
                }}
              />
              <span className="mt-[5px] block text-center text-[5.5px] leading-[7px] text-text-tertiary">{label}</span>
            </div>
          ))}
        </div>

        {/* middle: feed */}
        <div className="absolute" style={at(266, 110, 303, 640)}>
          <div className="absolute flex gap-[6px]" style={{ left: 0, top: 0 }}>
            <span className="flex h-[21px] w-7 items-center justify-center rounded-full bg-text-primary text-[7.5px] font-semibold text-white">All</span>
            <span className="flex h-[21px] w-[73px] items-center justify-center rounded-full border border-[#ecebef] bg-white text-[7.5px] font-medium text-text-secondary">Members Only</span>
            <span className="flex h-[21px] w-[42px] items-center justify-center rounded-full border border-[#ecebef] bg-white text-[7.5px] font-medium text-text-secondary">Public</span>
          </div>
          <span className="absolute text-[8px] font-semibold leading-[10px] text-text-primary" style={{ left: 1, top: 28 }}>Recent</span>
          <span className="absolute flex items-center gap-[3px] text-[6.5px] leading-[9px] text-text-secondary" style={{ left: 1, top: 49 }}>
            <PinIcon size={7} /> Pinned <span className="ml-[2px] text-text-muted">1h ago</span>
          </span>

          <div className="absolute grid grid-cols-[176fr_62fr_62fr] grid-rows-2 gap-px overflow-hidden rounded-[10px] bg-white" style={at(0, 67, 303, 187)}>
            <Tile className="row-span-2" />
            <Tile iconSize={11} />
            <Tile iconSize={11} />
            <Tile iconSize={11} />
            <Tile className="!bg-[#535251] text-[13.5px] font-medium text-white">+3</Tile>
          </div>
          <span className="absolute text-[9px] leading-[11px] text-text-primary" style={{ left: 1, top: 261 }}>
            Sunday market haul + what&apos;s in my studio bag this week
          </span>
          <span className="absolute inset-x-0 h-px bg-[#f7f6f5]" style={{ top: 284 }} />
          <span className="absolute text-[6.5px] leading-[9px] text-text-muted" style={{ left: 1, top: 293 }}>2h ago</span>
          <p className="absolute whitespace-nowrap text-[9px] leading-[11.3px] text-text-primary" style={{ left: 1, top: 308 }}>
            Three things I wish someone told me before my first year of teaching
            <br />
            yoga: your body will not look like your students&apos; bodies, rest is a practice
            <br />
            not a reward, and the…
          </p>
          <span className="absolute text-[6.5px] font-semibold leading-[9px] text-text-primary" style={{ left: 1, top: 346 }}>see more</span>
          <span className="absolute inset-x-0 h-px bg-[#f7f6f5]" style={{ top: 366 }} />
          <span className="absolute text-[6.5px] leading-[9px] text-text-muted" style={{ left: 1, top: 376 }}>5h ago</span>

          <div className="absolute grid grid-cols-[176fr_124fr] grid-rows-2 gap-px overflow-hidden rounded-[10px] bg-white" style={at(0, 390, 303, 188)}>
            <Tile className="row-span-2" />
            <Tile />
            <Tile />
          </div>
          <span className="absolute text-[9px] leading-[11px] text-text-primary" style={{ left: 1, top: 586 }}>Studio shoot</span>
          <span className="absolute inset-x-0 h-px bg-[#f7f6f5]" style={{ top: 609 }} />
          <span className="absolute text-[6.5px] leading-[9px] text-text-muted" style={{ left: 1, top: 619 }}>18h ago</span>
        </div>

        {/* right: event + subscriptions */}
        <div className="absolute" style={at(581, 110, 165, 420)}>
          <div
            className="absolute inset-x-0 top-0 h-[155px] overflow-hidden rounded-[10px]"
            style={{ backgroundImage: "linear-gradient(135deg, var(--accent) 0%, #1f192f 78%)" }}
          >
            <span className="absolute -right-[22px] -top-[22px] size-[96px] rounded-full bg-white/[0.12]" />
            <span className="absolute flex h-[17px] items-center gap-1 rounded-md bg-white/20 pl-1.5 pr-2 text-[5.5px] font-medium tracking-[0.02em] text-white" style={{ left: 10, top: 9 }}>
              <span className="size-[3px] rounded-full bg-[#ff5a5a]" />
              UPCOMING EVENT
            </span>
            <p className="absolute text-[11px] font-medium leading-[14.5px] text-white" style={{ left: 10, top: 83 }}>
              Live Q&amp;A: Building a
              <br />
              Slow Morning Routine
            </p>
            <span className="absolute text-[6.5px] leading-[9px] text-white/60" style={{ left: 10, top: 121 }}>Sun, Apr 24 · 7:00 PM</span>
            <Button className="bg-white text-[7px] font-medium text-text-primary" style={at(11, 124, 64, 19)}>
              Set Reminder
            </Button>
          </div>
          <span className="absolute h-[3px] w-[11px] rounded-full bg-text-primary" style={{ left: 71, top: 158 }} />
          <span className="absolute size-[3px] rounded-full bg-[#d9d9d9]" style={{ left: 86, top: 158 }} />
          <span className="absolute size-[3px] rounded-full bg-[#d9d9d9]" style={{ left: 93, top: 158 }} />

          <span className="absolute text-[9.8px] font-semibold leading-3 text-text-primary" style={{ left: 1, top: 176 }}>Subscriptions</span>
          <span className="absolute right-0 text-[7.2px] font-semibold leading-[9px] text-text-primary" style={{ top: 178 }}>View all ›</span>

          <PlanCard top={195} height={99} name="Community" price="₹199" detail="Community posts & Lives" detailGap={0} />
          <PlanCard top={301} height={97} name="Inner Circle" price="₹599" detail="Everything + 1:1 access" detailGap={-2} />
        </div>

        {/* decorative scrollbar */}
        <div className="absolute bottom-0 top-[43px] w-2 bg-[#d9d9d9]" style={{ left: 790 }}>
          <span className="absolute inset-x-0 top-[6px] h-[50px] rounded-full bg-[#8a8a94]" />
        </div>
      </div>
    </div>
  );
}

function PlanCard({ top, height, name, price, detail, detailGap }: { top: number; height: number; name: string; price: string; detail: string; detailGap: number }) {
  return (
    <div className="absolute inset-x-0 rounded-[10px] bg-surface-muted" style={{ top, height }}>
      <span className="absolute text-[8.4px] font-medium leading-[10px] text-text-primary" style={{ left: 12, top: 13 }}>{name}</span>
      <span className="absolute flex items-baseline gap-[3px] text-text-primary" style={{ left: 12, top: 23 }}>
        <span className="text-[13px] font-semibold leading-[18px]">{price}</span>
        <span className="text-[7.5px] text-text-muted">/mo</span>
      </span>
      <span className="absolute text-[7px] leading-[9px] text-text-tertiary" style={{ left: 12, top: 46 + detailGap }}>{detail}</span>
      <Button className="bg-[var(--accent)] text-[8.5px] font-medium text-white" style={at(11, 60 + detailGap, 142, 28)}>
        Subscribe
      </Button>
    </div>
  );
}
