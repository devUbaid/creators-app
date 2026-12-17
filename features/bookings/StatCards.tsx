import { Radio, TrendingUp } from "lucide-react";

const STATS = [
  { label: "Total live streams", value: "1,000", delta: "+12" },
  { label: "Total video calls", value: "1,000", delta: "+12" },
  { label: "Total audio calls", value: "1,000", delta: "+12" },
  { label: "Total bookings", value: "1,000", delta: "+12" },
];

/** The four headline numbers at the top of the bookings page (static mock data, as in the frame). */
export function StatCards() {
  return (
    <ul className="grid grid-cols-1 gap-4 min-[500px]:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:pr-[7px]">
      {STATS.map((stat) => (
        <li key={stat.label} className="flex h-[134px] flex-col justify-between rounded-lg border border-border-default p-[11px] pb-0">
          <div className="h-16 rounded-md bg-surface-stat p-2">
            <p className="flex items-center gap-1.5 text-body-md text-text-tertiary">
              <span aria-hidden="true" className="flex size-5 items-center justify-center rounded-sm bg-[#ece6f6] text-[#7a4fb5]">
                <Radio size={13} strokeWidth={1.5} />
              </span>
              {stat.label}
            </p>
            <p className="mt-[3px] pl-[30px] text-subheading-lg text-text-strong">{stat.value}</p>
          </div>
          <p className="flex items-center gap-2 pb-[14px] pl-px text-body text-text-muted">
            <TrendingUp aria-hidden="true" size={16} strokeWidth={1.5} className="text-text-success" />
            <span>
              <span className="font-medium text-text-success">{stat.delta}</span> from last week
            </span>
          </p>
        </li>
      ))}
    </ul>
  );
}
