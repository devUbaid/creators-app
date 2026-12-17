"use client";

import { useRouter } from "next/navigation";
import { useRequireAuth } from "@/features/auth/useRequireAuth";
import { useSession } from "@/store/sessionStore";

/** TEMPORARY placeholder so the login flow has somewhere to land; replaced by the real dashboard in Flow 2. */
export default function DashboardPlaceholder() {
  const { user, ready } = useRequireAuth();
  const signOut = useSession((state) => state.signOut);
  const router = useRouter();

  if (!ready) return null;

  return (
    <main className="p-8">
      <h1 className="text-title-lg text-text-strong">Dashboard (placeholder)</h1>
      <p className="mt-2 text-body text-text-secondary">Signed in as {user?.email}</p>
      <button
        type="button"
        onClick={() => {
          signOut();
          router.replace("/");
        }}
        className="mt-4 rounded-md border border-border-default px-4 py-2 text-button-md"
      >
        Sign out
      </button>
    </main>
  );
}
