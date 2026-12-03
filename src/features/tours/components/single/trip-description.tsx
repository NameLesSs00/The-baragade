import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Info } from "lucide-react";
import { useTranslations } from "next-intl";

interface TripDescriptionProps {
  description: string;
}

export function TripDescription({ description }: TripDescriptionProps) {
  const t = useTranslations("TripsPage.single");
  if (!description) return null;

  return (
    <section className="rounded-3xl border border-[#dfe9e6] bg-white p-6 shadow-[0_4px_25px_rgba(6,62,66,0.04)] sm:p-8">
      <div className="mb-6 flex items-center gap-3 border-b border-[#dfe9e6] pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f6f3] text-[var(--color-ocean)]">
          <Info size={18} />
        </div>
        <h2 className="text-xl font-bold text-[var(--color-deep-ocean)] sm:text-2xl">
          {t("descriptionTitle")}
        </h2>
      </div>

      <div className="prose prose-slate max-w-none leading-relaxed text-[var(--color-muted)] prose-headings:font-bold prose-headings:text-[var(--color-deep-ocean)] prose-p:mb-4 prose-p:leading-relaxed prose-li:my-1 prose-strong:text-[var(--color-deep-ocean)]">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {description}
        </ReactMarkdown>
      </div>
    </section>
  );
}
