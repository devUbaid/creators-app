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
        <li key={stat.label} className="flex h-[134px] flex-col justify-between rounded-md border border-border-subtle p-[10px] pb-0">
          <div className="h-16 rounded-xs bg-surface-stat px-1.5 pt-[7px]">
            <p className="flex items-center gap-[5px] text-body-md text-text-tertiary">
              <span aria-hidden="true" className="flex size-[19px] items-center justify-center rounded-xs bg-[#e5deeb] text-[#693f8b]">
                <Radio size={15} strokeWidth={1.5} />
              </span>
              {stat.label}
            </p>
            <p className="pl-6 text-[18px] font-semibold leading-6 text-text-strong">{stat.value}</p>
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
