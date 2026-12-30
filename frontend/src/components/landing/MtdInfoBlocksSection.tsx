import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { HmrcMtdRecognisedMark } from "@/components/brand/HmrcMtdRecognisedMark";
import { HmrcDowntimeNotice } from "@/components/landing/HmrcDowntimeNotice";
import { NewYearBadge, NewYearHeroDecor } from "@/components/landing/NewYearRibbon";
import { isNewYearSeason } from "@/components/landing/season";
import { HOMEPAGE_MTD_INFO_BLOCKS } from "@/data/mtdInfoBlocks";

export function MtdInfoBlocksSection() {
  const newYear = isNewYearSeason();

  return (
    <section
      id="mtd-info-blocks"
      className={`relative flex w-full scroll-mt-28 flex-col overflow-hidden border-b border-brand-green/15 md:min-h-[calc(100dvh-6.5rem)] ${
        newYear
          ? "bg-gradient-to-b from-[#0b2e22] via-[#114232] to-[#0d3528]"
          : "bg-gradient-to-b from-[#0d5c36] via-[#0f6b3f] to-[#0a4d2e]"
      }`}
      aria-labelledby="mtd-info-blocks-heading"
    >
      {newYear ? null : (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 1.5px)`,
            backgroundSize: "28px 28px",
          }}
          aria-hidden
        />
      )}
      {newYear ? <NewYearHeroDecor /> : null}

      {newYear ? (
        <div className="relative z-10 min-h-[18.5rem] px-4 pt-12 pb-12 sm:min-h-[22rem] sm:px-10 sm:pt-14 sm:pb-14 lg:min-h-[24rem]">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <NewYearBadge />
            <p className="mb-2 text-sm font-bold tracking-[0.2em] text-emerald-100 uppercase sm:text-base">
              Making Tax Digital
            </p>
            <h1
              id="mtd-info-blocks-heading"
              className="text-[1.7rem] font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              MTD information &amp; Guide
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-emerald-50/90 sm:text-base">
              Ten topic blocks covering income tax, VAT, deadlines, record-keeping, and more — each links to two full
              HMRC-aligned guides.
            </p>
          </div>
        </div>
      ) : (
        <div
          className="relative z-10 flex flex-1 flex-col px-3 py-6 pb-10 sm:px-8 sm:py-10 lg:px-12 lg:py-12"
        >
          <div className="mx-auto w-full max-w-[1600px] text-center">
            <HmrcDowntimeNotice />
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-200/95 sm:text-sm">
              Making Tax Digital
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <h1
                id="mtd-info-blocks-heading"
                className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl"
              >
                MTD information &amp; Guide
              </h1>
              <HmrcMtdRecognisedMark size="footer" onDark />
            </div>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
              Ten topic blocks covering income tax, VAT, deadlines, record-keeping, and more — each links to two full
              HMRC-aligned guides.
            </p>
            <div className="mt-5">
              <Link
                href="/how-to-use"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-black no-underline shadow-sm transition hover:bg-brand-mint"
              >
                How to use SelfSubmit
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      )}

      {newYear ? (
        <div className="relative z-10 mb-6 flex flex-wrap items-center justify-center gap-3 px-3">
          <Link
            href="/how-to-use"
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-black no-underline shadow-sm transition hover:bg-brand-mint"
          >
            How to use SelfSubmit
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          </Link>
          <HmrcMtdRecognisedMark size="footer" onDark />
        </div>
      ) : null}

      <div
        className={`relative z-10 mx-auto grid w-full max-w-[1600px] flex-1 auto-rows-fr grid-cols-1 gap-3 px-3 pb-10 min-[420px]:grid-cols-2 sm:gap-4 sm:px-8 sm:pb-12 md:grid-cols-3 lg:grid-cols-5 lg:gap-5 lg:px-12 lg:pb-14 ${
          newYear ? "mt-2" : "mt-6 sm:mt-10"
        }`}
      >
        {HOMEPAGE_MTD_INFO_BLOCKS.map((block) => {
          const Icon = block.icon;
          return (
            <article
              key={block.id}
              className="group flex min-h-[8rem] flex-col rounded-xl border border-white/15 bg-white/95 p-3.5 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-white hover:shadow-xl sm:min-h-[10rem] sm:p-5 lg:min-h-[11rem]"
            >
              <Icon
                className="h-8 w-8 shrink-0 text-brand-green transition group-hover:scale-105 sm:h-9 sm:w-9"
                strokeWidth={1.75}
                aria-hidden
              />
              <p className="mt-3 text-left text-xs font-bold leading-snug text-brand-black sm:text-sm">
                {block.title}
              </p>
              <p className="mt-1.5 flex-1 text-left text-xs leading-relaxed text-brand-muted line-clamp-4 sm:line-clamp-5">
                {block.summary}
              </p>
              <div className="mt-auto flex flex-col gap-1.5 pt-2 sm:pt-3">
                {block.guides.map((guide) => (
                  <Link
                    key={guide.href}
                    href={guide.href}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-green hover:underline"
                  >
                    {guide.title}
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 transition group-hover:translate-x-0.5" />
                  </Link>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
