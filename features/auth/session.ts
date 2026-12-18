import { useAvailability } from "@/store/availabilityStore";
import { useBookings } from "@/store/bookingsStore";
import { useCalls } from "@/store/callsStore";
import { useNotifications } from "@/store/notificationStore";
import { useSession } from "@/store/sessionStore";
import type { SessionUser, SiteTheme } from "@/types/session";

export interface Account {
  user: SessionUser;
  site: SiteTheme;
  complete: boolean;
}

// clear local demo data if a different account logs in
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

// true while signing out, so we go home and not to login
export const signOutState = { leaving: false };

export async function endServerSession() {
  // keepalive: still sends if the tab is closed
  await fetch("/api/auth/logout", { method: "POST", keepalive: true }).catch(() => undefined);
}
