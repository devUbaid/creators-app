"use client";

import { useClock } from "@/store/clockStore";
import { useSession } from "@/store/sessionStore";

function greetingFor(time: number) {
  const hour = new Date(time).getHours();
  if (hour < 12) return "Good morning";
  return hour < 17 ? "Good afternoon" : "Good evening";
}

export function Greeting() {
  const user = useSession((state) => state.user);
  const now = useClock((state) => state.now);

  return (
    <>
      <h1 className="text-title-lg text-text-strong">
        {greetingFor(now)}, {user?.firstName}
      </h1>
      <p className="mt-2 text-body-sm text-text-secondary lg:mt-[22px]">Here’s what’s happening with your page today.</p>
    </>
  );
}
