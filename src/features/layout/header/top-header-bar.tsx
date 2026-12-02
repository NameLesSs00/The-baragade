import { SITE } from "@/src/shared/config/site-config";

export function TopHeaderBar() {
  return (
    <div className="bg-[#063e42] text-[#e2eeeb] text-[11px] sm:text-xs">
      <div className="mx-auto flex h-[32px] sm:h-[37px] w-full max-w-[1392px] items-center justify-between gap-4 px-[18px] sm:px-[30px] lg:px-12">
        <div>
          <a
            href={SITE.contact.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Hurghada, Red Sea, Egypt
          </a>
          <span className="hidden sm:inline ml-[23px] text-[#c9e3df]">
            · Explore with a local team
          </span>
        </div>

        <div className="flex items-center">
          <span>EUR €</span>
        </div>
      </div>
    </div>
  );
}
