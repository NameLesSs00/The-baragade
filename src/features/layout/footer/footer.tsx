"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";

import { BrandLogo } from "@/src/shared/components/brand-logo";
import { Link } from "@/src/i18n/navigation";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getHttpUrl,
  getMailtoHref,
  getSiteSetting,
  getSiteSocialLinks,
  getTelHref,
} from "@/src/shared/config/site-settings";

const footerLinkClass =
  "inline-flex w-fit items-center gap-1 py-1.5 text-sm text-[#c3dad6] transition-colors hover:text-white";

export function Footer() {
  const t = useTranslations("Footer");
  const settings = useSiteSettings();
  const brandName = getSiteSetting(settings, "site.brand.name");
  const address = getSiteSetting(settings, "site.contact.address.full");
  const mapsUrl = getHttpUrl(
    getSiteSetting(settings, "site.contact.mapsUrl"),
  );
  const phone = getSiteSetting(settings, "site.contact.phones.primary");
  const phoneDisplay = getSiteSetting(
    settings,
    "site.contact.phones.primaryDisplay",
  );
  const phoneHref = getTelHref(phone);
  const email = getSiteSetting(settings, "site.contact.emails.primary");
  const emailHref = getMailtoHref(email);
  const socialLinks = getSiteSocialLinks(settings);
  const exploreLinks = [
    { label: t("allTours"), href: "/trips" },
    { label: t("experiences"), href: "/experiences" },
    { label: t("destinations"), href: "/destinations" },
    { label: t("travelJournal"), href: "/blogs" },
  ];

  const companyLinks = [
    { label: t("about"), href: "/about" },
    { label: t("gallery"), href: "/gallery" },
    { label: t("faq"), href: "/faq" },
    { label: t("contactUs"), href: "/contact-us" },
  ];

  return (
    <footer className="mt-14 w-full bg-[#063438] pb-6 text-[#c3dad6] sm:mt-20">
      <div className="mx-auto w-full max-w-[1392px] px-[18px] pt-10 sm:px-[30px] sm:pt-12 lg:px-12 lg:pt-16">
        <div className="mb-10 flex flex-col items-start justify-between gap-6 border-b border-white/15 pb-9 lg:mb-12 lg:flex-row lg:items-center lg:pb-10">
          <div>
            <div className="mb-3 flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.14em] text-[#a7d8cf]">
              <span className="h-0.5 w-[17px] rounded-lg bg-[#efa153]" />
              <span>{t("eyebrow")}</span>
            </div>
            <h2 className="max-w-[650px] font-heading text-[28px] font-extrabold leading-[1.16] tracking-[-0.06em] text-white sm:text-[35px]">
              {t("headline")}
            </h2>
            <p className="mt-2.5 max-w-[650px] text-[15px] leading-[1.7] text-[#c3dad6]">
              {t("description")}
            </p>
          </div>

          <Link
            href="/trips"
            className="inline-flex min-h-[50px] shrink-0 items-center gap-2.5 rounded-full bg-[#efa153] px-6 py-3 text-sm font-bold text-[#123739] transition-colors hover:bg-[#075c61] hover:text-white"
          >
            <span>{t("exploreTours")}</span>
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:gap-x-10 lg:grid-cols-[1.5fr_1fr_1.2fr_1.2fr] lg:gap-12">
          <div className="col-span-2 lg:col-span-1">
            <BrandLogo variant="dark" href="/" />
            <p className="mt-5 max-w-[310px] text-sm leading-6 text-[#c3dad6]">
              {t("companyDescription")}
            </p>

            {socialLinks.length > 0 ? (
              <div
                className="mt-5 flex items-center gap-2.5"
                role="group"
                aria-label={t("socialMedia")}
              >
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("socialAria", {
                        name: item.name.toLowerCase(),
                      })}
                      className={`flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all hover:-translate-y-0.5 hover:text-white ${item.hoverBg}`}
                    >
                      <Icon className="size-[17px]" />
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div>
            <h3 className="mb-4 font-heading text-[15px] font-bold text-white">
              {t("explore")}
            </h3>
            <nav className="flex flex-col" aria-label={t("explore")}>
              {exploreLinks.map((item) => (
                <Link className={footerLinkClass} href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-[15px] font-bold text-white">
              {t("helpfulLinks")}
            </h3>
            <nav className="flex flex-col" aria-label={t("helpfulLinks")}>
              {companyLinks.map((item) => (
                <Link className={footerLinkClass} href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {((address && mapsUrl) || (phoneDisplay && phoneHref) || (email && emailHref)) ? (
            <div>
              <h3 className="mb-4 font-heading text-[15px] font-bold text-white">
                {t("getInTouch")}
              </h3>
              <address className="flex flex-col gap-3 not-italic">
                {address && mapsUrl ? (
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-2.5 text-sm leading-6 text-[#c3dad6] transition-colors hover:text-white"
                  >
                    <MapPin
                      className="mt-1 shrink-0 text-[#efa153]"
                      size={16}
                    />
                    <span>{address}</span>
                  </a>
                ) : null}
                {phoneDisplay && phoneHref ? (
                  <a
                    href={phoneHref}
                    className="flex items-center gap-2.5 text-sm text-[#c3dad6] transition-colors hover:text-white"
                  >
                    <Phone className="shrink-0 text-[#efa153]" size={16} />
                    <span>{phoneDisplay}</span>
                  </a>
                ) : null}
                {email && emailHref ? (
                  <a
                    href={emailHref}
                    className="flex items-center gap-2.5 break-all text-sm text-[#c3dad6] transition-colors hover:text-white"
                  >
                    <Mail className="shrink-0 text-[#efa153]" size={16} />
                    <span>{email}</span>
                  </a>
                ) : null}
              </address>
            </div>
          ) : null}
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/15 pt-5 text-xs text-[#a7c2be] sm:mt-12 sm:flex-row sm:items-center sm:gap-4">
          {brandName ? (
            <span>
              © {new Date().getFullYear()} {brandName}.{" "}
              {t("allRightsReserved")}
            </span>
          ) : null}
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
            <span>{t("madeForTravelers")}</span>
            <span className="hidden text-white/25 sm:inline" aria-hidden="true">
              •
            </span>
            <span>
              {t("poweredBy")}{" "}
              <a
                href="https://tech-gear.net/en"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#c3dad6] underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-[#efa153]"
              >
                Tech Gear Solutions
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
