import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

export const Route = createFileRoute("/terms")({
  component: TermsPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr ? `شروط الاستخدام | ${COMPANY.name}` : `Terms of Service | ${COMPANY.name}`,
      description: isAr
        ? "مراجعة شروط الخدمة وحدود استخدام أدوات البحث عن مفاتيح المناطق وبيانات الامتثال في ENTEC."
        : "Review ENTEC Terms of Service and Data License governing the use of our NANP lookup tools and telecom intelligence.",
    });
  },
});

function TermsPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "شروط الاستخدام" : "Terms of Service"}
          </h1>
          <p className="text-xs text-muted-foreground">
            {isAr ? "سارية منذ: 1 يناير 2026 · آخر تحديث: 11 ديسمبر 2026" : "Effective: January 1, 2026 · Updated: December 11, 2026"}
          </p>
        </div>

        <div className="glass-panel p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-border/70 space-y-5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1">
              {isAr ? "1. قبول الشروط" : "1. Acceptance of Terms"}
            </h2>
            <p>
              {isAr
                ? "باستخدامك لمنصة ENTEC فإنك توافق على الالتزام بهذه الشروط؛ إذا كنت لا توافق يرجى التوقف عن استخدام الخدمة."
                : "By using the ENTEC platform, you agree to be bound by these Terms of Service."}
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1">
              {isAr ? "2. دقة البيانات وإخلاء المسؤولية" : "2. Data Accuracy & Disclaimer"}
            </h2>
            <p>
              {isAr
                ? "تُجمع البيانات من مصادر عامة موثوقة (NANPA وIANA وFCC) وتُقدَّم «كما هي» دون ضمان استمرارية التوافر أو الكمال التام لتغير خطط الترقيم باستمرار."
                : 'Data is compiled from NANPA, IANA and FCC sources and provided "as is" without warranty of uninterrupted availability, as numbering allocations evolve continuously.'}
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1">
              {isAr ? "3. مسؤولية امتثال TCPA" : "3. TCPA Responsibility"}
            </h2>
            <p>
              {isAr
                ? "مؤشرات ساعات الاتصال (8 ص – 9 م محلياً) إرشادية فقط، ويظل المستخدم مسؤولاً عن الالتزام بقوانين الولاية والقوانين الفيدرالية لحملات الاتصال."
                : "Calling-window indicators (8:00 AM – 9:00 PM local) are informational guidance; users remain solely responsible for federal and state telemarketing compliance."}
            </p>
          </div>

          <div id="who-called-me" className="scroll-mt-24">
            <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1">
              {isAr ? "4. بلاغات «مين كلمني»" : '4. "Who Called Me" Reports'}
            </h2>
            <ul className="list-disc ps-5 space-y-1.5">
              <li>
                {isAr
                  ? "اكتب فقط ما حدث في المكالمة من تجربتك. لا تكتب أسماء أشخاص أو عناوين أو أرقاماً أخرى أو بيانات بنكية، ولا تتهم شخصاً محدداً."
                  : "Only describe what happened on the call, from your own experience. Do not post people's names, addresses, other phone numbers or financial details, and do not accuse a named person."}
              </li>
              <li>
                {isAr
                  ? "يُمنع المحتوى المسيء أو التهديد أو الإعلانات أو الروابط أو البلاغات الكاذبة. نحذف البيانات الشخصية تلقائياً، ونحجز بعض التعليقات للمراجعة، ونخفي التعليقات التي يبلّغ عنها عدة زوار، ويحق لنا حذف أي بلاغ."
                  : "Abusive content, threats, ads, links and false reports are not allowed. We remove personal details automatically, hold some comments for review, hide comments that several visitors flag, and may remove any report."}
              </li>
              <li>
                {isAr
                  ? "البلاغات آراء أصحابها وليست تحققاً من ENTEC. لا نعرض هوية صاحب أي رقم، والرقم الظاهر قد يكون مزيفاً."
                  : "Reports are the opinions of the people who post them, not findings by ENTEC. We do not identify who owns any number, and caller ID can be spoofed."}
              </li>
              <li>
                {isAr
                  ? "إذا كان الرقم لك، استخدم رابط «طلب الإزالة» في صفحة الرقم أو راسلنا على "
                  : "If a number is yours, use the “Request removal” link on its page or email "}
                <a href={`mailto:${COMPANY.email}`} className="text-primary hover:underline">{COMPANY.email}</a>
                {isAr ? ". نراجع الطلبات يدوياً عادة خلال 7 أيام عمل." : ". Requests are reviewed by hand, usually within 7 business days."}
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1">
              {isAr ? "5. القانون الحاكم" : "5. Governing Law"}
            </h2>
            <p>
              {isAr
                ? "يدير الموقع شركة ENTEC LLC ومقرها مالفرن، بنسلفانيا. تخضع هذه الشروط وتُفسَّر وفق قوانين كومنولث بنسلفانيا والولايات المتحدة الأمريكية."
                : "This site is operated by ENTEC LLC, Malvern, Pennsylvania. These terms are governed by the laws of the Commonwealth of Pennsylvania and the United States of America."}
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
