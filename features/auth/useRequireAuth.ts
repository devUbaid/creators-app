"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/store/sessionStore";

/**
 * Client-side route guard for /dashboard/* and /onboarding/*: redirects to the landing page with the
 * auth modal open when nobody is signed in. `ready` is false until the persisted session was read
 * (so there is no flash of the wrong state and no false redirect on refresh).
 */
export function useRequireAuth() {
  const user = useSession((state) => state.user);
  const router = useRouter();
  // false while server-rendering / hydrating, true on the client afterwards.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    if (mounted && !user) router.replace("/?auth=email");
  }, [mounted, user, router]);

  return { user, ready: mounted && Boolean(user) };
}
