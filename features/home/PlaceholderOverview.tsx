import { Skeleton } from "@/components/ui/Skeleton";
import { Greeting } from "./Greeting";

const LINES = ["w-[320px]", "w-[220px]", "w-[320px]", "w-[220px]", "w-[320px]", "w-[220px]"];

// the grey blocks page from the figma call pop-up frames
export function PlaceholderOverview() {
  return (
    <div className="px-4 pb-16 pt-6 sm:px-8 lg:pl-[34px] lg:pr-10 lg:pt-8">
      <Greeting />

      <div aria-hidden="true" className="mt-[23px] grid grid-cols-2 gap-[17px] lg:grid-cols-4">
        {[0, 1, 2, 3].map((key) => (
          <div key={key} className="h-[110px] rounded-lg border border-border-default p-5">
            <Skeleton className="h-2.5 w-[90px] max-w-full" />
            <Skeleton className="mt-2.5 h-[22px] w-[60px] bg-border-default!" />
          </div>
        ))}
      </div>

      <div aria-hidden="true" className="mt-[25px] grid grid-cols-1 gap-[17px] md:grid-cols-2">
        {[0, 1].map((key) => (
          <div key={key} className="h-[380px] rounded-lg border border-border-default p-5">
            {LINES.map((width, line) => (
              <Skeleton
                key={line}
                className={`h-2.5 max-w-full ${width} ${line === 0 ? "" : "mt-3 bg-border-default!"}`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
