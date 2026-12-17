import { Suspense } from "react";
import { Landing } from "@/components/landing/Landing";
import { AuthModalHost } from "@/features/auth/AuthModalHost";

export default function HomePage() {
  return (
    <>
      <Landing />
      <Suspense fallback={null}>
        <AuthModalHost />
      </Suspense>
    </>
  );
}
