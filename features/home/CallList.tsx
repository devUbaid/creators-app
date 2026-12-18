import { SectionHeading, InitialAvatar } from "@/features/bookings/parts";
import { AVATARS } from "@/lib/seed";
import { formatInr } from "@/lib/time";

export interface CallRow {
  id: string;
  name: string;
  detail: string;
  price: number;
}

interface CallListProps {
  title: string;
  rows: CallRow[];
  emptyText: string;
}

export function CallList({ title, rows, emptyText }: CallListProps) {
  return (
    <section aria-label={title} className="min-w-0 rounded-lg border border-border-default p-5">
      <SectionHeading count={rows.length}>{title}</SectionHeading>
      {rows.length === 0 ? (
        <p className="mt-4 text-body-sm text-text-secondary">{emptyText}</p>
      ) : (
        <ul className="mt-2 divide-y divide-border-default">
          {rows.map((row) => (
            <li key={row.id} className="flex items-center gap-3 py-3">
              <InitialAvatar name={row.name} photo={AVATARS[row.name]} size={32} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-card-title text-text-strong">{row.name}</p>
                <p className="text-caption text-text-tertiary">{row.detail}</p>
              </div>
              <p className="shrink-0 text-card-title text-text-strong">{formatInr(row.price)}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
