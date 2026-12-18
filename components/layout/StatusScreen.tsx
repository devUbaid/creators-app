import type { ReactNode } from "react";

interface StatusScreenProps {
  title: string;
  message: string;
  // buttons or links under the text
  children: ReactNode;
}

export function StatusScreen({ title, message, children }: StatusScreenProps) {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center bg-surface-page px-4 text-center">
      <h1 className="text-title-lg text-text-strong">{title}</h1>
      <p className="mt-2 max-w-[360px] text-body-sm text-text-secondary">{message}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
    </main>
  );
}
