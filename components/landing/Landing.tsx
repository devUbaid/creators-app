import Link from "next/link";

const NAV = ["Nav 1", "Nav 2", "Nav 3", "Nav 4"];

/** Lo-fi dummy landing page ("Landing Page — Lo-Fi (Dummy)"). Sign-in entry points open the auth modal. */
export function Landing() {
  return (
    <div className="min-h-dvh bg-surface-page text-[#333333]">
      <header className="flex h-[65px] items-center bg-[#f5f5f5] px-6">
        <div aria-hidden="true" className="h-6 w-[72px] shrink-0 sm:w-[110px] bg-[#bfbfbf]" />
        <nav aria-label="Primary" className="ml-[283px] hidden bg-white lg:block">
          <ul className="flex text-[14px] leading-[17px] text-[#737373]">
            {NAV.map((item, index) => (
              <li key={item} className={index === 0 ? "" : "ml-[34.7px]"}>
                <a href="#" className="block">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2.5">
          <Link
            href="/?auth=email"
            scroll={false}
            className="whitespace-nowrap px-2 py-2 sm:px-4 text-[14px] leading-[17px] text-[#1f201f] hover:underline"
          >
            Sign In
          </Link>
          <Link
            href="/?auth=email"
            scroll={false}
            className="flex h-[33px] items-center whitespace-nowrap rounded-[6px] bg-[#1e1e1e] px-3 sm:px-4 text-[14px] font-medium leading-[17px] text-white transition-colors hover:bg-[#3a3a3a]"
          >
            Join as a Creator
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1032px] flex-col items-center px-4 pb-16 pt-24 text-center">
        <p className="text-[12px] uppercase leading-4 tracking-[0.09em] text-[#8c8c8c]">Placeholder eyebrow text</p>
        <h1 className="mt-[17px] max-w-[700px] text-[36px] font-bold leading-[44px] text-[#333333] sm:text-[48px] sm:leading-[58px]">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="mt-[22px] max-w-[560px] text-[18px] leading-[22px] tracking-[0.018em] text-[#737373]">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is
          finalized.
        </p>
        <div className="mt-5 flex items-start gap-3">
          <Link
            href="/?auth=email"
            scroll={false}
            className="flex h-[41px] w-[126px] items-center justify-center rounded-[4px] bg-[#4d4d4d] text-[14px] font-medium text-white transition-colors hover:bg-[#333333]"
          >
            Get Started
          </Link>
          <a
            href="#"
            className="flex h-[43px] w-[126px] items-center justify-center rounded-[4px] border border-[#b3b3b3] bg-white text-[14px] text-[#333333] transition-colors hover:bg-[#f5f5f5]"
          >
            Learn More
          </a>
        </div>
        <div className="mt-5 flex h-[240px] w-full items-center justify-center bg-surface-placeholder text-[14px] uppercase tracking-[0.04em] text-[#8c8c8c] sm:h-[360px] lg:h-[460px]">
          Image placeholder
        </div>
      </main>
    </div>
  );
}
