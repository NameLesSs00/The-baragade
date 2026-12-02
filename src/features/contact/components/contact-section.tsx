"use client";

import { ContactBreadcrumb } from "./contact-breadcrumb";
import { ContactForm } from "./contact-form";
import { ContactHero } from "./contact-hero";
import { ContactInfo } from "./contact-info";
import { ContactMap } from "./contact-map";
import { ContactSocial } from "./contact-social";

export function ContactSection() {
  return (
    <div className="min-h-screen bg-[#f6f2e9]">
      <ContactHero />

      <main className="mx-auto w-full max-w-[1392px] px-[18px] py-8 sm:px-[30px] sm:py-12 lg:px-12 lg:py-16">
        <ContactBreadcrumb />
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
          <div>
            <ContactForm />
          </div>

          <div className="flex flex-col gap-5">
            <ContactInfo />
            <ContactMap />
            <ContactSocial />
          </div>
        </div>
      </main>
    </div>
  );
}
