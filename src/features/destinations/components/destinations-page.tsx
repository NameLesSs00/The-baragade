"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";

import { useDestinationsQuery } from "@/src/features/categories/api/get-destinations";
import { DestinationCard } from "@/src/features/destinations/components/destination-card";
import { DestinationsHero } from "@/src/features/destinations/components/destinations-hero";

const gridVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const FALLBACK_DESTINATIONS = [
  {
    id: 2,
    name: "Hurghada",
    imageUrl:
      "https://sunnytour.premiumasp.net/images/destinations/71a9e90e-d2a5-486b-9520-9013c7bba806.webp",
    tripsCount: 0,
    isFeatured: true,
  },
  {
    id: 5,
    name: "Cairo",
    imageUrl:
      "https://sunnytour.premiumasp.net/images/destinations/f038fe06-62a9-44ec-a73c-f890adce752b.webp",
    tripsCount: 0,
    isFeatured: true,
  },
  {
    id: 6,
    name: "Luxor",
    imageUrl:
      "https://sunnytour.premiumasp.net/images/destinations/a7fa59fd-78a4-4568-b804-39b8039cc9cb.webp",
    tripsCount: 0,
    isFeatured: true,
  },
  {
    id: 4,
    name: "Aswan",
    imageUrl:
      "https://sunnytour.premiumasp.net/images/destinations/c74ac07e-7c06-455d-95bf-513738b41ee5.webp",
    tripsCount: 0,
    isFeatured: true,
  },
  {
    id: 3,
    name: "Giza",
    imageUrl:
      "https://sunnytour.premiumasp.net/images/destinations/760463d9-4275-49e5-af44-fd37f0a94f70.webp",
    tripsCount: 0,
    isFeatured: false,
  },
  {
    id: 7,
    name: "El Gouna",
    imageUrl:
      "https://sunnytour.premiumasp.net/images/destinations/ab9c8da6-98c5-41c5-90a7-837c13aa2f62.webp",
    tripsCount: 0,
    isFeatured: true,
  },
];

function DestinationCardSkeleton() {
  return (
    <div className="h-[260px] sm:h-[300px] lg:h-[330px] w-full animate-pulse rounded-[18px] sm:rounded-[22px] bg-[#dfe9e6]" />
  );
}

export function DestinationsPage() {
  const { data: destinations, isLoading } = useDestinationsQuery(false);
  const t = useTranslations("DestinationsPage");

  const rawDestinations =
    destinations && destinations.length > 0
      ? destinations
      : FALLBACK_DESTINATIONS;

  const sortedDestinations = [...rawDestinations].sort((a, b) => {
    if (a.id === 2 || /hurghada/i.test(a.name)) return -1;
    if (b.id === 2 || /hurghada/i.test(b.name)) return 1;
    if (a.isFeatured === b.isFeatured) return a.name.localeCompare(b.name);
    return a.isFeatured ? -1 : 1;
  });

  return (
    <div className="min-h-screen bg-[#fdfcf9]">
      <DestinationsHero />

      <main className="mx-auto w-full max-w-[1392px] px-[18px] py-8 sm:px-[30px] sm:py-12 lg:px-12 lg:py-16">
        {/* Centered Breadcrumbs */}
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          aria-label="Breadcrumb"
          className="mb-8 sm:mb-12 flex items-center justify-center text-xs sm:text-sm font-medium text-[#607476]"
        >
          <Link href="/" className="transition-colors hover:text-[#075c61]">
            {t("breadcrumb.home")}
          </Link>
          <span className="mx-2 text-[#aabeba]">/</span>
          <span className="font-semibold text-[#075c61]">Experiences</span>
        </motion.nav>

        {isLoading && !destinations ? (
          <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]">
            {Array.from({ length: 6 }).map((_, i) => (
              <DestinationCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <motion.div
            variants={gridVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[30px]"
          >
            {sortedDestinations.map((destination) => (
              <motion.div
                key={destination.id}
                variants={cardVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <DestinationCard destination={destination} variant="page" />
              </motion.div>
            ))}
          </motion.div>
        )}
      </main>
    </div>
  );
}
