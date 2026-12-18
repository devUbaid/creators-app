import { useAvailability } from "@/store/availabilityStore";
import { useBookings } from "@/store/bookingsStore";
import { useCalls } from "@/store/callsStore";
import { useNotifications } from "@/store/notificationStore";
import { useSession } from "@/store/sessionStore";
import type { SessionUser, SiteTheme } from "@/types/session";

/** What the auth routes return for an account. */
export interface Account {
  user: SessionUser;
  site: SiteTheme;
  /** False until the profile step was finished. */
  complete: boolean;
}

/**
 * Takes over an account the server just signed in. Availability and bookings are demo data kept in this browser, so
 * they start afresh when a different account signs in.
 */
export function startSession({ user, site }: Account) {
  const { account, signIn, setSite } = useSession.getState();
  if (account && account !== (user.email || user.phone)) {
    useAvailability.getState().reset();
    useBookings.getState().reset();
    useCalls.getState().reset();
    useNotifications.getState().reset();
  }
  signIn(user);
  setSite(site);
}

/** Set while a deliberate sign-out is heading to the home page, so the route guard doesn't send it to the log in step. */
export const signOutState = { leaving: false };

/** Ends the server session, which also removes its cookie. Signing out goes ahead even if this fails. */
export async function endServerSession() {
  // keepalive: the request still goes out if the visitor closes or reloads the page straight away.
  await fetch("/api/auth/logout", { method: "POST", keepalive: true }).catch(() => undefined);
}
