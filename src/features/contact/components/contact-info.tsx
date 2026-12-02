"use client";

import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion, type Variants, useReducedMotion } from "framer-motion";

import { WhatsAppIcon } from "@/src/shared/components/icons";
import {
  SITE,
  mailtoHref,
  telHref,
  whatsappUrl,
} from "@/src/shared/config/site-config";

const infoContainerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const infoCardVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

export function ContactInfo() {
  const t = useTranslations("ContactPage.info");
  const shouldReduceMotion = useReducedMotion();

  const cards = [
    {
      id: "phone",
      icon: Phone,
      label: t("phone.label"),
      value: SITE.contact.phones.primaryDisplay,
      href: telHref(SITE.contact.phones.primary),
    },
    {
      id: "phone-secondary",
      icon: Phone,
      label: t("phone.label"),
      value: SITE.contact.phones.secondaryDisplay,
      href: telHref(SITE.contact.phones.secondary),
    },
    {
      id: "whatsapp",
      icon: WhatsAppIcon,
      label: "WhatsApp",
      value: SITE.contact.phones.primaryDisplay,
      href: whatsappUrl(),
    },
    {
      id: "email",
      icon: Mail,
      label: t("email.label"),
      value: SITE.contact.emails.primary,
      href: mailtoHref(SITE.contact.emails.primary),
    },
    {
      id: "email-secondary",
      icon: Mail,
      label: t("email.label"),
      value: SITE.contact.emails.secondary,
      href: mailtoHref(SITE.contact.emails.secondary),
    },
    {
      id: "location",
      icon: MapPin,
      label: t("location.label"),
      value: t("location.value"),
      href: SITE.contact.mapsUrl,
    },
  ];

  return (
    <motion.div
      variants={infoContainerVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "show"}
      viewport={{ once: true, margin: "-60px" }}
      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        const opensNewTab = card.href.startsWith("http");

        return (
          <motion.a
            key={card.id}
            variants={infoCardVariants}
            href={card.href}
            target={opensNewTab ? "_blank" : undefined}
            rel={opensNewTab ? "noopener noreferrer" : undefined}
            className="group flex min-h-[96px] items-center gap-3.5 rounded-[18px] border border-[#e1e9e5] bg-white p-4 shadow-[0_8px_24px_rgba(18,55,57,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b8cec7] hover:shadow-[0_14px_30px_rgba(18,55,57,0.08)]"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-[#edf6f4] text-[#075c61] transition-colors group-hover:bg-[#075c61] group-hover:text-white">
              <Icon className="size-5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10px] font-extrabold uppercase tracking-[0.13em] text-[#7b9290]">
                {card.label}
              </span>
              <span className="mt-1 block break-words text-sm font-bold leading-snug text-[#123739] transition-colors group-hover:text-[#075c61]">
                {card.value}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 shrink-0 text-[#9aacab] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#075c61]"
            />
          </motion.a>
        );
      })}
    </motion.div>
  );
}
