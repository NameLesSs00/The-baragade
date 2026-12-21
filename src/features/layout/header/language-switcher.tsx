"use client";

import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown } from "lucide-react";

import { usePathname, useRouter } from "@/src/i18n/navigation";
import { locales, type AppLocale } from "@/src/i18n/locales";

const LANGUAGE_INFO: Record<
  AppLocale,
  {
    labelKey: "english" | "french" | "german" | "polish";
    flagUrl: string;
    code: string;
  }
> = {
  en: { labelKey: "english", flagUrl: "https://flagcdn.com/gb.svg", code: "EN" },
  fr: { labelKey: "french", flagUrl: "https://flagcdn.com/fr.svg", code: "FR" },
  de: { labelKey: "german", flagUrl: "https://flagcdn.com/de.svg", code: "DE" },
  pl: { labelKey: "polish", flagUrl: "https://flagcdn.com/pl.svg", code: "PL" },
};

export function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const locale = useLocale() as AppLocale;
  const localeT = useTranslations("LocaleSwitcher");
  const pathname = usePathname();
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleLanguageSelect(nextLocale: AppLocale) {
    if (nextLocale !== locale) {
      const suffix = `${window.location.search}${window.location.hash}`;
      router.push(`${pathname}${suffix}`, { locale: nextLocale });
    }
    setIsOpen(false);
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex h-7 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 text-[#e2eeeb] transition-colors hover:border-white/35 hover:bg-white/15"
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label={localeT("label")}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Image
          src={LANGUAGE_INFO[locale].flagUrl}
          alt=""
          width={20}
          height={14}
          className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover"
        />
        <span className="font-bold uppercase tracking-wider">{LANGUAGE_INFO[locale].code}</span>
        <ChevronDown
          size={12}
          className={`text-[#c9e3df] transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 top-full z-[60] mt-2 w-40 overflow-hidden rounded-xl border border-[#dfe9e6] bg-white p-1.5 text-[#123739] shadow-[0_12px_30px_rgba(6,62,66,0.16)]"
            role="menu"
          >
            {locales.map((language) => (
              <button
                key={language}
                type="button"
                role="menuitemradio"
                aria-checked={locale === language}
                onClick={() => handleLanguageSelect(language)}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors ${
                  locale === language
                    ? "bg-[#f0f6f3] text-[#075c61]"
                    : "text-[#123739] hover:bg-[#f7fbfd] hover:text-[#075c61]"
                }`}
              >
                <span className="flex items-center gap-2">
                  <Image
                    src={LANGUAGE_INFO[language].flagUrl}
                    alt=""
                    width={20}
                    height={14}
                    className="h-3.5 w-5 rounded-[2px] object-cover"
                  />
                  {localeT(LANGUAGE_INFO[language].labelKey)}
                </span>
                {locale === language && <Check size={14} strokeWidth={2.5} />}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
