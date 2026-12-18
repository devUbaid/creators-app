"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { StatusScreen } from "@/components/layout/StatusScreen";
import { Button } from "@/components/ui/Button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusScreen title="Something went wrong" message="We couldn't load this page. Please try again.">
      <Button size="md" onClick={() => retry()}>
        Try again
      </Button>
      <Button size="md" variant="outline" onClick={() => router.push("/")}>
        Go to home
      </Button>
    </StatusScreen>
  );
}
