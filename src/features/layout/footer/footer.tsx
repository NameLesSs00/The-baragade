import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { BrandLogo } from "@/src/shared/components/brand-logo";
import { mailtoHref, SITE, telHref } from "@/src/shared/config/site-config";

const exploreLinks = [
  { label: "All tours", href: "/trips" },
  { label: "Experiences", href: "/experiences" },
  { label: "Destinations", href: "/destinations" },
  { label: "Travel journal", href: "/blogs" },
];

const companyLinks = [
  { label: "About us", href: "/about" },
  { label: "Photo gallery", href: "/gallery" },
  { label: "Frequently asked questions", href: "/faq" },
  { label: "Contact us", href: "/contact-us" },
];

const footerLinkClass =
  "inline-flex w-fit items-center gap-1 py-1.5 text-sm text-[#c3dad6] transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="mt-14 w-full bg-[#063438] pb-6 text-[#c3dad6] sm:mt-20">
      <div className="mx-auto w-full max-w-[1392px] px-[18px] pt-10 sm:px-[30px] sm:pt-12 lg:px-12 lg:pt-16">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-9 lg:mb-12 lg:flex-row lg:items-center lg:pb-10">
          <div>
            <div className="mb-3 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#a7d8cf]">
              <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
              <span>The Red Sea is calling</span>
            </div>
            <h2 className="max-w-[650px] font-heading text-[28px] font-extrabold leading-[1.16] tracking-[-0.06em] text-white sm:text-[35px]">
              Let&apos;s make your holiday memorable.
            </h2>
            <p className="mt-2.5 max-w-[650px] text-[15px] leading-[1.7] text-[#c3dad6]">
              Discover an adventure that feels like you, from a relaxing island
              day to a thrilling desert escape.
            </p>
          </div>

          <Link
            href="/trips"
            className="inline-flex min-h-[50px] shrink-0 items-center gap-2.5 rounded-full bg-[#efa153] px-6 py-3 text-sm font-bold text-[#123739] transition-colors hover:bg-[#075c61] hover:text-white"
          >
            <span>Explore all tours</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-10 lg:grid-cols-[1.5fr_1fr_1.2fr_1.2fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <BrandLogo variant="dark" href="/" />
            <p className="mt-5 max-w-[310px] text-sm leading-6 text-[#c3dad6]">
              Your starting point for sea trips, desert adventures, and cultural
              discoveries on Egypt&apos;s Red Sea coast.
            </p>

            <div className="mt-5 flex items-center gap-2.5" aria-label="Social media">
              {SITE.social.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit us on ${item.name}`}
                    className={`flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:-translate-y-0.5 hover:text-white ${item.hoverBg}`}
                  >
                    <Icon className="size-[17px]" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-[15px] font-bold text-white">
              Explore
            </h3>
            <nav className="flex flex-col" aria-label="Explore">
              {exploreLinks.map((item) => (
                <Link className={footerLinkClass} href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-[15px] font-bold text-white">
              Helpful links
            </h3>
            <nav className="flex flex-col" aria-label="Helpful links">
              {companyLinks.map((item) => (
                <Link className={footerLinkClass} href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-[15px] font-bold text-white">
              Get in touch
            </h3>
            <address className="flex flex-col gap-3 not-italic">
              <a
                href={SITE.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-sm leading-6 text-[#c3dad6] transition-colors hover:text-white"
              >
                <MapPin className="mt-1 shrink-0 text-[#efa153]" size={16} />
                <span>{SITE.contact.address.full}</span>
              </a>
              <a
                href={telHref(SITE.contact.phones.primary)}
                className="flex items-center gap-2.5 text-sm text-[#c3dad6] transition-colors hover:text-white"
              >
                <Phone className="shrink-0 text-[#efa153]" size={16} />
                <span>{SITE.contact.phones.primaryDisplay}</span>
              </a>
              <a
                href={mailtoHref(SITE.contact.emails.primary)}
                className="flex items-center gap-2.5 break-all text-sm text-[#c3dad6] transition-colors hover:text-white"
              >
                <Mail className="shrink-0 text-[#efa153]" size={16} />
                <span>{SITE.contact.emails.primary}</span>
              </a>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/15 pt-5 text-xs text-[#a7c2be] sm:mt-12 sm:flex-row sm:gap-4">
          <span>
            © {new Date().getFullYear()} {SITE.brand.name}. All rights reserved.
          </span>
          <span>Made for curious travellers · Hurghada, Egypt</span>
        </div>
      </div>
    </footer>
  );
}
