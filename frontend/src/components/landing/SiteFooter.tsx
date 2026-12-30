import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";

import { HmrcMtdRecognisedMark } from "@/components/brand/HmrcMtdRecognisedMark";
import { SelfSubmitLogo } from "@/components/brand/SelfSubmitLogo";
import { NewYearFooterDecor } from "@/components/landing/NewYearRibbon";
import { FooterCopyright } from "@/components/legal/CompanyDetails";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

const linkClass = "text-sm text-gray-300 no-underline transition hover:text-brand-green";

export function SiteFooter() {
  return (
    <footer className="relative z-20 mt-auto w-full overflow-hidden border-t border-white/10 bg-[#1a1d1f] text-white">
      <NewYearFooterDecor />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-12 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_2fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-4 sm:gap-5">
              <Link href="/" className="inline-flex shrink-0" aria-label="SelfSubmit home">
                <SelfSubmitLogo variant="light" className="scale-100 sm:scale-105" />
              </Link>
              <HmrcMtdRecognisedMark size="footer" onDark />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-400">
              Making Tax Digital record-keeping software for UK sole traders and landlords.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61596502893667", Icon: Facebook },
                { label: "TikTok", href: "https://www.tiktok.com/@selfsubmit", Icon: TikTokIcon },
                { label: "Instagram", href: "https://www.instagram.com/selfsubmit/", Icon: Instagram },
                { label: "LinkedIn", href: "https://www.linkedin.com/in/clicado-media-uk-025a7539b", Icon: Linkedin },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-600 text-gray-200 no-underline transition hover:border-brand-green hover:bg-brand-green/10 hover:text-brand-green"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
            <FooterColumn
              title="Product"
              links={[
                { href: "/", label: "Home" },
                { href: "/how-to-use", label: "How to use" },
                { href: "/features", label: "Features" },
                { href: "/pricing", label: "Pricing" },
                { href: "/business-types", label: "Business types" },
                { href: "/faq", label: "FAQ" },
              ]}
            />
            <FooterColumn
              title="MTD"
              links={[
                { href: "/#mtd-info-blocks", label: "Information blocks" },
                { href: "/blog", label: "Guides & blog" },
                { href: "/how-tax-due-works", label: "How tax due works" },
                { href: "/tax-calculator", label: "Tax calculator" },
                { href: "/hmrc-agent", label: "HMRC agent" },
              ]}
            />
            <FooterColumn
              title="Company"
              links={[
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
                { href: "/partners", label: "Partners" },
                { href: "/security", label: "Security" },
              ]}
            />
            <FooterColumn
              title="Legal"
              links={[
                { href: "/privacy", label: "Privacy" },
                { href: "/terms", label: "Terms" },
                { href: "/cookies", label: "Cookies" },
                { href: "/gdpr", label: "GDPR" },
              ]}
            />
            <FooterColumn
              title="Support"
              links={[
                { href: "/how-to-use", label: "How to use" },
                { href: "/how-it-works", label: "How it works" },
                { href: "/status", label: "Status" },
                { href: "/faq", label: "FAQ" },
                { href: "/contact", label: "Contact" },
              ]}
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3 border-t border-gray-700 pt-8">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-500">Secure payments via Stripe</p>
          <div className="rounded-lg bg-white px-4 py-2 shadow-sm ring-1 ring-black/5 sm:rounded-xl sm:px-5 sm:py-2.5">
            <Image
              src="/payment-methods.png"
              alt="Visa, Mastercard, American Express, Apple Pay, Google Pay, Shop Pay, PayPal, and Samsung Pay"
              width={640}
              height={44}
              className="h-6 w-auto max-w-[min(100%,36rem)] sm:h-7"
              unoptimized
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-center justify-items-center gap-y-4 border-t border-gray-700 pt-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:justify-items-stretch md:gap-x-4">
          <div className="hidden md:block" aria-hidden="true" />
          <FooterCopyright />
          <Link
            href="/about#company-information"
            className="flex items-center gap-2.5 no-underline md:justify-self-end"
          >
            <span className="text-xs text-gray-500">Developed by</span>
            <span className="inline-flex items-center rounded-md bg-white px-2.5 py-1.5 shadow-sm ring-1 ring-black/5">
              <Image
                src="/brand/clicado-logo.png"
                alt="Clicado Media UK Ltd"
                width={970}
                height={260}
                className="h-7 w-auto sm:h-8"
                unoptimized
                loading="eager"
              />
            </span>
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-sm font-bold text-white">{title}</p>
      <ul className="mt-3 space-y-2.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
