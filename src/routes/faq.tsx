import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Loader2 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { useI18n } from "@/lib/i18n";
import { fetchFaqsFromDb, type FaqRecord } from "@/lib/collections";
import { isFirebaseConfigured } from "@/lib/firebase";

import { COMPANY } from "@/data/company";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr ? `الأسئلة الشائعة | ${COMPANY.name}` : `FAQ - Frequently Asked Questions | ${COMPANY.name}`,
      description: isAr
        ? "إجابات موثوقة على أكثر الأسئلة شيوعاً حول مفاتيح المناطق الأمريكية والكندية، قواعد TCPA، ومكافحة الاحتيال."
        : "Get authoritative answers to frequently asked questions about North American Area Codes, TCPA compliance, and phone intelligence from ENTEC.",
      keywords: isAr
        ? "أسئلة مفاتيح أمريكا, امتثال TCPA, احتيال وانجيري"
        : "area code FAQ, TCPA compliance questions, NANP questions, phone intelligence help",
    });
  },
});

const DEFAULT_FAQS: FaqRecord[] = [
  {
    id: "faq-1",
    question: "What is the difference between an area code overlay and a split?",
    answer:
      "In a geographic split, an existing area code’s boundary is divided, requiring half the territory to adopt a new 3-digit code. In an overlay, a new area code is introduced across the exact same geographic boundary as the existing code. All existing numbers remain unchanged, but 10-digit dialing becomes mandatory for all local calls.",
    order: 1,
  },
  {
    id: "faq-2",
    question: "What are the legal calling hours under the TCPA?",
    answer:
      "Under the Telephone Consumer Protection Act (47 U.S.C. § 227) and FCC rules (47 CFR § 64.1200), telemarketing and commercial outreach calls may only be made between 8:00 AM and 9:00 PM local time at the recipient's location. Some states enforce even stricter courtesy hours (such as 9:00 AM to 8:00 PM). ENTEC dynamically flags each NPA according to this standard.",
    order: 2,
  },
  {
    id: "faq-3",
    question: "Why do some Caribbean numbers look like US phone numbers?",
    answer:
      "Eighteen Caribbean island nations (including Jamaica with 876, Grenada with 473, and the Dominican Republic with 809/829/849) participate in the North American Numbering Plan (NANP). They use the country code +1 followed by a 3-digit area code, identical in appearance to domestic US and Canadian numbers, but are billed as high-tariff international calls.",
    order: 3,
  },
  {
    id: "faq-4",
    question: "How does the One-Ring (Wangiri) scam work?",
    answer:
      "Fraudulent autodialers place a call to a domestic number and disconnect after just one ring. The curious recipient sees a missed call from what looks like a familiar domestic area code and calls back. The call is connected to an expensive overseas premium toll service, resulting in massive charges on the consumer's phone bill.",
    order: 4,
  },
  {
    id: "faq-5",
    question: "How frequently is ENTEC's area code registry updated?",
    answer:
      "Our area code facts are built from NANPA's official NPA database. We re-check it when new codes are announced and at least once a month; the file date and a log of changes are on the Data Sources & Methodology page.",
    order: 5,
  },
  {
    id: "faq-6",
    question: "Can I use ENTEC data for CRM and call center compliance?",
    answer:
      "The free Bulk Extractor pulls US and Canadian numbers out of text, CSV, Excel or Word files in your browser and shows each number's state, local time and calling-window status. It is a helper, not legal advice: you remain responsible for federal and state telemarketing rules.",
    order: 6,
  },
];

function FaqPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  const { data: faqs, isLoading } = useQuery({
    queryKey: ["faqsList"],
    queryFn: fetchFaqsFromDb,
    enabled: isFirebaseConfigured,
  });

  const displayFaqs = (faqs && faqs.length > 0) ? faqs : DEFAULT_FAQS;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {isAr
              ? "إجابات سريعة حول أكواد المناطق، قواعد TCPA، ومخاطر الاحتيال."
              : "Quick answers on NANP numbering, TCPA calling hours, and fraud checks."}
          </p>
        </div>

        {isLoading && displayFaqs.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 space-y-3">
            <Loader2 className="size-7 animate-spin text-primary" />
            <p className="text-xs text-muted-foreground">
              {isAr ? "جاري تحميل الأسئلة الشائعة..." : "Loading FAQs..."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {displayFaqs.map((faq, i) => (
              <details
                key={faq.id || i}
                open={i === 0}
                className="group glass-panel rounded-2xl border border-border/70 hover:border-primary/30 transition-colors overflow-hidden"
              >
                <summary className="list-none cursor-pointer p-4 sm:p-5 flex items-center justify-between gap-3 select-none">
                  <div className="flex items-start gap-3">
                    <span className="text-primary font-mono text-[11px] font-bold px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 shrink-0 mt-0.5">
                      Q{faq.order || i + 1}
                    </span>
                    <h2 className="font-display text-sm sm:text-base font-bold text-foreground leading-snug">
                      {faq.question}
                    </h2>
                  </div>
                  <ChevronDown className="size-4 text-muted-foreground shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-border/40 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        )}
      </main>

      <Footer />

      {/* Structured Data for FAQPage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": displayFaqs.map((faq) => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          }).replace(/</g, '\\u003c')
        }}
      />
    </div>
  );
}
