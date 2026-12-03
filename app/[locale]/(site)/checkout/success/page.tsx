"use client";

import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import {
  CheckCircle2,
  CalendarDays,
  Users,
  Compass,
  MapPin,
  Building,
  User,
  Mail,
  Phone,
  Globe,
  Sparkles,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useCartStore } from "@/src/store/use-cart-store";
import type { AppLocale } from "@/src/i18n/locales";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getSiteSetting,
  getWhatsAppUrl,
} from "@/src/shared/config/site-settings";
import { RevealOnView } from "@/src/components/reveal-on-view";

export default function CheckoutSuccessPage() {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("CheckoutSuccessPage");
  const { lastBooking } = useCartStore();
  const settings = useSiteSettings();
  const brandName = getSiteSetting(settings, "site.brand.name");
  const whatsappNumber = getSiteSetting(
    settings,
    "site.contact.whatsappNumber",
  );

  const handleWhatsAppClick = () => {
    if (!whatsappNumber) {
      return;
    }

    const nl = "\n";
    let message = `Hello${brandName ? ` ${brandName}` : ""}! I just made a reservation.${nl}${nl}`;
    if (lastBooking) {
      message += `*Lead Guest:* ${lastBooking.firstName} ${lastBooking.lastName}${nl}`;
      message += `*Email:* ${lastBooking.email}${nl}`;
      message += `*Phone:* ${lastBooking.phone}${nl}`;
      if (lastBooking.hotelName) message += `*Hotel:* ${lastBooking.hotelName}${nl}`;
      if (lastBooking.roomNo) message += `*Room No:* ${lastBooking.roomNo}${nl}`;
      message += `${nl}*Booked Tours:*${nl}`;
      lastBooking.tripsBookings.forEach((trip) => {
        message += `• *${trip.title}* on *${trip.leaveDate}* (${trip.noAdult} Adults${trip.noChild > 0 ? `, ${trip.noChild} Children` : ""})${nl}`;
      });
      message += `${nl}*Total Price:* €${lastBooking.totalPrice.toFixed(2)}${nl}${nl}`;
    }
    message += `Could you please confirm the pickup time and details for my trip?`;

    const href = getWhatsAppUrl(whatsappNumber, message);

    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f2e9] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-8 text-center">
        
        {/* Celebration Header & Icon */}
        <RevealOnView className="flex flex-col items-center gap-4">
          <div className="relative flex h-20 w-20 items-center justify-center rounded-3xl border border-[#c6ddd4] bg-[#eaf4ef] text-[#075c61] shadow-[0_12px_28px_rgba(7,92,97,0.12)] sm:h-24 sm:w-24">
            <CheckCircle2 size={46} strokeWidth={2.2} />
            <div className="absolute -top-1.5 -right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-brand-orange)] text-[var(--color-deep-ocean)] shadow-xs">
              <Sparkles size={14} />
            </div>
          </div>

          <div className="flex flex-col gap-2 max-w-xl">
            <div className="inline-flex items-center justify-center gap-1.5 self-center rounded-full border border-[#c6ddd4] bg-[#eaf4ef] px-3.5 py-1 text-xs font-bold text-[#075c61]">
              <span>Reservation Confirmed</span>
            </div>
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[var(--color-deep-ocean)] sm:text-4xl">
              {t("title")}
            </h1>
            <p className="text-sm leading-relaxed text-[var(--color-muted)] sm:text-base">
              {t("description")}
            </p>
          </div>
        </RevealOnView>

        {/* Official Voucher Ticket Card */}
        <RevealOnView className="w-full" delay={0.08} amount={0.05}>
          {lastBooking ? (
            <div className="w-full overflow-hidden rounded-[28px] border border-[#dfe9e6] bg-white text-left shadow-[0_12px_36px_rgba(6,62,66,0.08)]">
            {/* Voucher Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dfe9e6] bg-[#f0f6f3] px-6 py-4.5">
              <div className="flex items-center gap-2">
                {brandName ? (
                  <>
                    <span className="text-base font-extrabold tracking-tight text-[var(--color-deep-ocean)]">{brandName}</span>
                    <span className="text-[#b4d3ce]">•</span>
                  </>
                ) : null}
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">Travel Voucher</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#c6ddd4] bg-white px-3 py-1 text-xs font-bold text-[#075c61]">
                  <ShieldCheck size={13} className="text-[#075c61]" />
                  <span>Confirmed &amp; Secured</span>
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              {/* Lead Guest Information Grid */}
              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                  Lead Guest Details
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div className="flex items-center gap-3 rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-3">
                    <User size={16} className="shrink-0 text-[var(--color-ocean)]" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] text-[var(--color-muted)]">Guest Name</span>
                      <span className="truncate text-xs font-bold text-[var(--color-deep-ocean)] sm:text-sm">
                        {lastBooking.firstName} {lastBooking.lastName}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-3">
                    <Mail size={16} className="shrink-0 text-[var(--color-ocean)]" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] text-[var(--color-muted)]">Email</span>
                      <span className="truncate text-xs font-bold text-[var(--color-deep-ocean)] sm:text-sm">
                        {lastBooking.email}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-3">
                    <Phone size={16} className="shrink-0 text-[var(--color-ocean)]" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] text-[var(--color-muted)]">Phone / WhatsApp</span>
                      <span className="truncate text-xs font-bold text-[var(--color-deep-ocean)] sm:text-sm">
                        {lastBooking.phone}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-3">
                    <Globe size={16} className="shrink-0 text-[var(--color-ocean)]" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[11px] text-[var(--color-muted)]">Nationality</span>
                      <span className="truncate text-xs font-bold text-[var(--color-deep-ocean)] sm:text-sm">
                        {lastBooking.nationality}
                      </span>
                    </div>
                  </div>

                  {lastBooking.hotelName && (
                    <div className="flex items-center gap-3 rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-3">
                      <Building size={16} className="shrink-0 text-[var(--color-ocean)]" />
                      <div className="flex flex-col min-w-0">
                        <span className="text-[11px] text-[var(--color-muted)]">Hotel Pickup</span>
                        <span className="truncate text-xs font-bold text-[var(--color-deep-ocean)] sm:text-sm">
                          {lastBooking.hotelName}
                        </span>
                      </div>
                    </div>
                  )}

                  {lastBooking.roomNo && (
                    <div className="flex items-center gap-3 rounded-2xl border border-[#dfe9e6] bg-[#f7fbfd] p-3">
                      <MapPin size={16} className="shrink-0 text-[var(--color-ocean)]" />
                      <div className="flex flex-col min-w-0">
                        <span className="text-[11px] text-[var(--color-muted)]">Room Number</span>
                        <span className="truncate text-xs font-bold text-[var(--color-deep-ocean)] sm:text-sm">
                          Room {lastBooking.roomNo}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Reserved Excursions Cards */}
              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[var(--color-muted)]">
                  Booked Excursions &amp; Tours ({lastBooking.tripsBookings.length})
                </h3>
                <div className="space-y-3">
                  {lastBooking.tripsBookings.map((trip) => (
                    <div
                      key={trip.id}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-[#dfe9e6] bg-white p-4 shadow-2xs transition-colors hover:border-[#b4d3ce] sm:flex-row sm:items-center"
                    >
                      <div className="flex flex-col gap-1">
                        <h4 className="text-sm font-bold text-[var(--color-deep-ocean)] sm:text-base">
                          {trip.title}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-[var(--color-muted)]">
                          <span className="flex items-center gap-1 font-medium">
                            <CalendarDays size={13} className="text-[var(--color-ocean)]" />
                            <span>{trip.leaveDate}</span>
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1 font-medium">
                            <Users size={13} className="text-[var(--color-ocean)]" />
                            <span>
                              {trip.noAdult} Adult{trip.noAdult !== 1 ? "s" : ""}
                              {trip.noChild > 0 ? `, ${trip.noChild} Child${trip.noChild !== 1 ? "ren" : ""}` : ""}
                            </span>
                          </span>
                        </div>
                      </div>

                      <div className="flex items-baseline justify-between border-t border-[#dfe9e6] pt-2 sm:flex-col sm:items-end sm:justify-center sm:border-t-0 sm:pt-0">
                        <span className="text-xs text-[var(--color-muted)] sm:text-[11px]">Subtotal</span>
                        <span className="text-lg font-black text-[var(--color-ocean)]">
                          €{trip.subTotal.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Grand Total Bar */}
              <div className="flex flex-col items-start gap-2 rounded-2xl border border-[#c6ddd4] bg-[#f0f6f3] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col">
                  <span className="text-base font-extrabold text-[var(--color-deep-ocean)]">Total Due on Pickup</span>
                  <span className="text-xs text-[var(--color-muted)]">All local transfers &amp; taxes included</span>
                </div>
                <span className="shrink-0 text-2xl font-black text-[var(--color-ocean)] sm:text-3xl">
                  €{lastBooking.totalPrice.toFixed(2)}
                </span>
              </div>
            </div>
            </div>
          ) : (
            <div className="w-full rounded-3xl border border-[#c6ddd4] bg-[#f0f6f3] p-8 text-center shadow-xs">
              <p className="text-sm font-medium text-[var(--color-muted)]">
                Your excursion reservation is saved in our system. Please click below to connect with your tour manager on WhatsApp!
              </p>
            </div>
          )}
        </RevealOnView>

        {/* Action Buttons: WhatsApp & Home Only (No Print, No IDs) */}
        <RevealOnView className="flex flex-col sm:flex-row items-center gap-3.5 w-full justify-center pt-2" delay={0.14}>
          {/* Main WhatsApp Confirmation CTA */}
          {whatsappNumber ? (
            <button
              type="button"
              onClick={handleWhatsAppClick}
              className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-8 py-4 font-bold text-white shadow-lg shadow-[#25D366]/20 transition-all hover:bg-[#20bd5a] active:scale-[0.98] sm:w-auto"
            >
              <WhatsAppIcon className="size-5 text-white" />
              <span>Connect on WhatsApp for Pickup Time</span>
            </button>
          ) : null}

          {/* Back Home */}
          <Link
            href={`/${locale}`}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-[#dfe9e6] bg-white px-7 py-4 font-bold text-[var(--color-deep-ocean)] shadow-2xs transition-all hover:border-[var(--color-ocean)] hover:text-[var(--color-ocean)] active:scale-[0.98] sm:w-auto"
          >
            <Compass size={17} />
            <span>{t("backHome")}</span>
            <ArrowRight size={16} />
          </Link>
        </RevealOnView>

      </div>
    </div>
  );
}
