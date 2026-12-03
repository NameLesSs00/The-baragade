"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, type Variants, useReducedMotion } from "framer-motion";
import { MessageSquare, Phone, Send, User } from "lucide-react";
import { WhatsAppIcon } from "@/src/shared/components/icons";
import { useSiteSettings } from "@/src/shared/components/site-settings-provider";
import {
  getSiteSetting,
  getWhatsAppUrl,
} from "@/src/shared/config/site-settings";

const formVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export function ContactForm() {
  const [form, setForm] = useState({ name: "", whatsapp: "", message: "" });
  const t = useTranslations("ContactPage.form");
  const heroT = useTranslations("ContactPage.hero");
  const shouldReduceMotion = useReducedMotion();
  const settings = useSiteSettings();
  const brandName = getSiteSetting(settings, "site.brand.name");
  const whatsappNumber = getSiteSetting(
    settings,
    "site.contact.whatsappNumber",
  );
  const whatsappHref = getWhatsAppUrl(whatsappNumber);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.whatsapp.trim() || !form.message.trim()) return;

    const message = t("whatsappMessage", {
      brand: brandName ?? "",
      name: form.name.trim(),
      whatsapp: form.whatsapp.trim(),
      message: form.message.trim(),
    });
    const href = getWhatsAppUrl(whatsappNumber, message);

    if (href) {
      window.open(href, "_blank", "noopener,noreferrer");
    }
  };

  if (!whatsappHref) {
    return null;
  }

  return (
    <motion.div
      variants={formVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView={shouldReduceMotion ? undefined : "show"}
      viewport={{ once: true, margin: "-80px" }}
      className="rounded-[24px] border border-[#e1e9e5] bg-white p-5 shadow-[0_12px_36px_rgba(18,55,57,0.06)] sm:rounded-[28px] sm:p-8 lg:p-10"
    >
      {/* Header */}
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#075c61]">
          <span className="h-0.5 w-5 rounded-full bg-[#efa153]" />
          {heroT("subtitle")}
        </span>
        <h2 className="font-heading mt-3 text-2xl font-extrabold tracking-[-0.04em] text-[#123739] sm:text-3xl">
          {t("title")}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#607476] sm:text-base">
          {t("description")}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
        {/* Name Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-name"
            className="text-sm font-bold text-[#123739]"
          >
            {t("fields.name.label")}
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7b9290]">
              <User size={18} />
            </span>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder={t("fields.name.placeholder")}
              className="w-full rounded-[14px] border border-[#d9e3df] bg-[#fafbf8] py-3.5 pl-11 pr-4 text-sm text-[#123739] outline-none transition-colors placeholder:text-[#8b9b99] focus:border-[#075c61] focus:bg-white focus:ring-4 focus:ring-[#075c61]/10"
            />
          </div>
        </div>

        {/* WhatsApp Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-whatsapp"
            className="text-sm font-bold text-[#123739]"
          >
            {t("fields.whatsapp.label")}
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#7b9290]">
              <Phone size={18} />
            </span>
            <input
              id="contact-whatsapp"
              name="whatsapp"
              type="tel"
              required
              value={form.whatsapp}
              onChange={handleChange}
              placeholder={t("fields.whatsapp.placeholder")}
              className="w-full rounded-[14px] border border-[#d9e3df] bg-[#fafbf8] py-3.5 pl-11 pr-4 text-sm text-[#123739] outline-none transition-colors placeholder:text-[#8b9b99] focus:border-[#075c61] focus:bg-white focus:ring-4 focus:ring-[#075c61]/10"
            />
          </div>
        </div>

        {/* Message Field */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="contact-message"
            className="text-sm font-bold text-[#123739]"
          >
            {t("fields.message.label")}
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-4 text-[#7b9290]">
              <MessageSquare size={18} />
            </span>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder={t("fields.message.placeholder")}
              className="w-full resize-none rounded-[14px] border border-[#d9e3df] bg-[#fafbf8] py-3.5 pl-11 pr-4 text-sm text-[#123739] outline-none transition-colors placeholder:text-[#8b9b99] focus:border-[#075c61] focus:bg-white focus:ring-4 focus:ring-[#075c61]/10"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          id="contact-submit-btn"
          type="submit"
          className="group mt-2 flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#075c61] px-6 py-4 text-sm font-bold text-white shadow-[0_8px_20px_rgba(7,92,97,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#063e42] hover:shadow-[0_12px_24px_rgba(7,92,97,0.24)] active:scale-[0.99] cursor-pointer sm:text-base"
        >
          <WhatsAppIcon className="size-4.5 text-white" />
          <span>{t("submit")}</span>
          <Send size={16} className="transition-transform group-hover:translate-x-1" />
        </button>
      </form>
    </motion.div>
  );
}
