"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/store/sessionStore";
import { signOutState, startSession, type Account } from "./session";

let check: Promise<void> | null = null;

/** Once per page load: brings the persisted account in line with the session cookie. */
function checkSession() {
  check ??= (async () => {
    const before = useSession.getState().user;
    const response = await fetch("/api/auth/me", { cache: "no-store" }).catch(() => null);
    // Someone signed in or out while we were asking: that is newer than this answer.
    if (useSession.getState().user !== before) return;
    if (response?.ok) {
      const account = (await response.json()) as Account;
      if (account.complete) startSession(account);
      else useSession.getState().signOut();
    } else if (response?.status === 401) {
      useSession.getState().signOut();
    }
    // Offline or a server error: keep what we have rather than signing the visitor out.
  })();
  return check;
}

/**
 * Client-side route guard for /dashboard/* and /onboarding/*: redirects to the landing page with the
 * auth modal open when nobody is signed in. A remembered account renders straight away and is checked against the
 * server in the background; without one, the server is asked before redirecting.
 */
export function useRequireAuth() {
  const user = useSession((state) => state.user);
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  // false while server-rendering / hydrating, true on the client afterwards.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  useEffect(() => {
    let live = true;
    signOutState.leaving = false;
    void checkSession().then(() => {
      if (live) setChecked(true);
    });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (mounted && checked && !user && !signOutState.leaving) router.replace("/?auth=email");
  }, [mounted, checked, user, router]);

  return { user, ready: mounted && Boolean(user) };
}
