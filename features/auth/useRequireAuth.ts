"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/store/sessionStore";
import { signOutState, startSession, type Account } from "./session";

let check: Promise<void> | null = null;

function checkSession() {
  check ??= (async () => {
    const before = useSession.getState().user;
    const response = await fetch("/api/auth/me", { cache: "no-store" }).catch(() => null);
    // user changed while we were waiting, ignore
    if (useSession.getState().user !== before) return;
    if (response?.ok) {
      const account = (await response.json()) as Account;
      if (account.complete) startSession(account);
      else useSession.getState().signOut();
    } else if (response?.status === 401) {
      useSession.getState().signOut();
    }
    // on network error keep the user logged in
  })();
  return check;
}

// redirect to login if not signed in
export function useRequireAuth() {
  const user = useSession((state) => state.user);
  const router = useRouter();
  const [checked, setChecked] = useState(false);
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
