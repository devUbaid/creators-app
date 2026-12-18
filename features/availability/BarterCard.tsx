/** "Barter collaborations" (C5). Static: it follows the creator's Instagram follower count, which the mock fixes. */
export function BarterCard() {
  return (
    <section aria-labelledby="barter-title" className="rounded-xl border border-border-default px-5 pb-[19px] pt-5">
      <h2 id="barter-title" className="text-card-title text-text-strong">
        Barter collaborations
      </h2>
      <p className="mt-[10px] text-[12px] leading-4 text-text-secondary">
        Whether brands can offer you a product-exchange deal instead of a paid one — based on your Instagram follower
        count.
      </p>
      <p className="mt-[11px] flex items-center gap-2 text-[13px] font-semibold leading-4 text-text-strong xl:whitespace-nowrap xl:tracking-[-0.15px]">
        <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-current" />
        Available to you — under 10,000 Instagram followers
      </p>
      <p className="mt-[11px] text-[12px] leading-4 text-text-secondary">
        AI never takes a barter call, even if your AI agent is on. You’ll handle those yourself.
      </p>
    </section>
  );
}
