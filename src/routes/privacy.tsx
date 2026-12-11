import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { COMPANY } from "@/data/company";
import { useI18n } from "@/lib/i18n";
import { buildLocaleHeadMeta, isArabicMatchContext } from "@/lib/seo-meta";

const EFFECTIVE = "2026-12-11";

export const Route = createFileRoute("/privacy")({
  component: PrivacyPage,
  head: (ctx) => {
    const isAr = isArabicMatchContext(ctx);
    return buildLocaleHeadMeta({
      title: isAr ? `سياسة الخصوصية | ${COMPANY.name}` : `Privacy Policy | ${COMPANY.name}`,
      description: isAr
        ? "ما البيانات التي يجمعها الموقع، ولماذا، ومع من تُشارك: إحصاءات Google Analytics، إعلانات Google AdSense، سجلات البحث، ونموذج التواصل، وكيف توقفها."
        : "What data this site collects, why, and who it is shared with: Google Analytics, Google AdSense ads, search logs and the contact form, and how to opt out.",
    });
  },
});

const ext = "text-primary hover:underline";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-sm sm:text-base font-bold text-foreground mb-1.5">{title}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={ext}>
      {children}
    </a>
  );
}

function PrivacyPage() {
  const { lang } = useI18n();
  const isAr = lang === "ar";

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary/25 selection:text-primary">
      <Header />

      <main className="flex-1 mx-auto max-w-3xl w-full px-4 sm:px-6 py-8 sm:py-12">
        <div className="text-center max-w-xl mx-auto mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-gradient mb-2">
            {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
          </h1>
          <p className="text-xs text-muted-foreground font-mono">
            {isAr ? `آخر تحديث: ${EFFECTIVE}` : `Last updated: ${EFFECTIVE}`}
          </p>
        </div>

        <div className="glass-panel p-5 sm:p-7 rounded-2xl sm:rounded-3xl border border-border/70 space-y-6 text-xs sm:text-sm text-muted-foreground leading-relaxed">
          <Block title={isAr ? "1. من نحن" : "1. Who we are"}>
            <p>
              {isAr
                ? `هذا الموقع (${COMPANY.canonicalDomain}) تديره ${COMPANY.legalName} (مالفرن، بنسلفانيا، الولايات المتحدة). يمكنك استخدام كل أدوات البحث دون إنشاء حساب ودون إدخال اسمك أو بريدك.`
                : `This site (${COMPANY.canonicalDomain}) is run by ${COMPANY.legalName} (Malvern, Pennsylvania, USA). You can use every lookup tool without an account and without giving your name or email.`}
            </p>
          </Block>

          <Block title={isAr ? "2. ما نجمعه ولماذا" : "2. What we collect and why"}>
            <ul className="list-disc ps-5 space-y-2">
              <li>
                <strong className="text-foreground">{isAr ? "عمليات البحث: " : "Searches: "}</strong>
                {isAr
                  ? "نحفظ نص البحث (مثل كود منطقة أو رقم كتبته)، وهل وُجدت نتيجة، ولغة الواجهة، ومنطقتك الزمنية، والدولة والمدينة التقريبية. نستخدمها لمعرفة الأكواد المطلوبة وتحسين الموقع. لا نحفظ عنوان IP الخاص بك مع هذه السجلات."
                  : "we store the search text (such as an area code or a number you typed), whether a result was found, the interface language, your time zone, and your approximate country and city. We use this to see which codes people look up and to improve the site. We do not store your IP address with these logs."}
              </li>
              <li>
                <strong className="text-foreground">{isAr ? "التفاعل: " : "Interactions: "}</strong>
                {isAr
                  ? "أحداث بسيطة مثل نسخ كود أو تبديل اللغة أو الوضع الليلي، مع الدولة والمدينة التقريبية."
                  : "simple events such as copying a code or switching language or theme, with approximate country and city."}
              </li>
              <li>
                <strong className="text-foreground">{isAr ? "نموذج التواصل وبلاغات الاحتيال: " : "Contact form and scam reports: "}</strong>
                {isAr
                  ? "ما تكتبه بنفسك (الاسم والبريد والرسالة، أو تفاصيل البلاغ) مع الدولة والمدينة التقريبية، لنرد عليك أو لنراجع البلاغ."
                  : "what you type yourself (name, email and message, or the report details) plus approximate country and city, so we can reply or review the report."}
              </li>
              <li>
                <strong className="text-foreground">{isAr ? "بلاغات «مين كلمني»: " : "“Who Called Me” reports: "}</strong>
                {isAr
                  ? "نحفظ الرقم الذي أبلغت عنه ونوع المكالمة وتعليقك (بعد حذف الأسماء والبريد والروابط والأرقام الأخرى منه تلقائياً) وتاريخ البلاغ، ونعرضها للعامة في صفحة الرقم. لمنع الإساءة نحفظ بصمة مشفرة غير قابلة للعكس (hash) من عنوان IP، لا العنوان نفسه. طلبات الإزالة تُحفظ مع السبب والبريد الذي تختار كتابته، ولا تُعرض للعامة."
                  : "we store the number you report, the call type, your comment (after names, emails, links and other numbers are removed automatically) and the date, and show them publicly on that number's page. To prevent abuse we keep a one-way hash of your IP address, not the address itself. Removal requests are stored with the reason and any email you choose to give, and are never shown publicly."}
              </li>
              <li>
                <strong className="text-foreground">{isAr ? "الفحص المجمّع: " : "Bulk extractor: "}</strong>
                {isAr
                  ? "قوائم الأرقام التي تلصقها تُعالج داخل متصفحك ولا تُرسل إلى خوادمنا ولا تُحفظ لدينا."
                  : "phone lists you paste are processed in your browser; they are not sent to or stored on our servers."}
              </li>
            </ul>
            <p>
              {isAr ? (
                <>
                  لمعرفة الدولة والمدينة التقريبية يرسل متصفحك طلباً إلى خدمة{" "}
                  <A href="https://ipapi.co/privacy/">ipapi.co</A>، التي ترى عنوان IP الخاص بك لتحديد الموقع التقريبي. نحفظ النتيجة في جلسة المتصفح فقط.
                </>
              ) : (
                <>
                  To find your approximate country and city, your browser sends a request to{" "}
                  <A href="https://ipapi.co/privacy/">ipapi.co</A>, which sees your IP address to estimate location. The result is kept only for your browser session.
                </>
              )}
            </p>
            <p>
              {isAr
                ? "تُحفظ هذه البيانات في Google Firebase (Firestore)، وهي خدمة سحابية تابعة لـ Google."
                : "This data is stored in Google Firebase (Firestore), a Google cloud service."}
            </p>
          </Block>

          <Block title={isAr ? "3. Google Analytics" : "3. Google Analytics"}>
            <p>
              {isAr ? (
                <>
                  نستخدم Google Analytics لقياس عدد الزيارات والصفحات الأكثر استخداماً، ونرسل إليها أيضاً أحداث البحث والتفاعل المذكورة أعلاه. تضع Google ملفات تعريف ارتباط (Cookies) لهذا الغرض. يمكنك قراءة{" "}
                  <A href="https://policies.google.com/technologies/partner-sites">كيف تستخدم Google البيانات من المواقع</A>، أو إيقاف التتبع بإضافة{" "}
                  <A href="https://tools.google.com/dlpage/gaoptout">Google Analytics Opt-out</A>.
                </>
              ) : (
                <>
                  We use Google Analytics to count visits and see which pages are used most, and we also send it the search and interaction events listed above. Google sets cookies for this. See{" "}
                  <A href="https://policies.google.com/technologies/partner-sites">how Google uses data from sites that use its services</A>, or opt out with the{" "}
                  <A href="https://tools.google.com/dlpage/gaoptout">Google Analytics Opt-out add-on</A>.
                </>
              )}
            </p>
          </Block>

          <Block title={isAr ? "4. الإعلانات (Google AdSense)" : "4. Advertising (Google AdSense)"}>
            <p>
              {isAr ? (
                <>
                  يعرض الموقع إعلانات من Google AdSense لتغطية تكاليفه. تستخدم Google وشركاؤها ملفات تعريف الارتباط لعرض إعلانات بناءً على زياراتك السابقة لهذا الموقع ومواقع أخرى. يمكنك إيقاف الإعلانات المخصصة من{" "}
                  <A href="https://adssettings.google.com">إعدادات إعلانات Google</A>، أو من إعلانات الشركات الأخرى عبر{" "}
                  <A href="https://www.aboutads.info/choices/">aboutads.info</A>.
                </>
              ) : (
                <>
                  The site shows Google AdSense ads to cover its costs. Google and its partners use cookies to serve ads based on your previous visits to this and other websites. You can turn off personalized ads in{" "}
                  <A href="https://adssettings.google.com">Google Ads Settings</A>, or opt out of other vendors' cookies at{" "}
                  <A href="https://www.aboutads.info/choices/">aboutads.info</A>.
                </>
              )}
            </p>
          </Block>

          <Block title={isAr ? "5. التخزين في متصفحك" : "5. Storage in your browser"}>
            <p>
              {isAr
                ? "نحفظ في متصفحك (localStorage وsessionStorage) تفضيلات مثل اللغة والوضع الليلي وقوائمك المحفوظة. هذه البيانات تبقى على جهازك ويمكنك حذفها بمسح بيانات الموقع من متصفحك."
                : "We keep preferences such as language, theme and your saved lists in your browser (localStorage and sessionStorage). This stays on your device; clear the site's data in your browser to remove it."}
            </p>
          </Block>

          <Block title={isAr ? "6. المشاركة والبيع" : "6. Sharing and selling"}>
            <p>
              {isAr
                ? "لا نبيع بياناتك. لا نشاركها إلا مع مزودي الخدمة المذكورين أعلاه (Google وipapi.co) لتشغيل الموقع، أو إذا طلب القانون ذلك."
                : "We do not sell your data. We share it only with the service providers named above (Google and ipapi.co) to run the site, or when the law requires it."}
            </p>
          </Block>

          <Block title={isAr ? "7. حقوقك" : "7. Your choices"}>
            <p>
              {isAr
                ? "يمكنك أن تطلب نسخة من رسائلك أو بلاغاتك أو حذفها في أي وقت عبر مراسلتنا. الموقع غير موجه للأطفال دون 13 عاماً ولا نجمع بياناتهم عن قصد."
                : "You can ask for a copy of your messages or reports, or ask us to delete them, at any time by emailing us. The site is not aimed at children under 13 and we do not knowingly collect their data."}
            </p>
          </Block>

          <Block title={isAr ? "8. التواصل بشأن الخصوصية" : "8. Privacy contact"}>
            <p>
              {isAr ? "للاستفسارات: " : "Questions? Email "}
              <a href={`mailto:${COMPANY.email}`} className={`${ext} font-mono`}>
                {COMPANY.email}
              </a>
              {" · "}
              <Link to="/contact" className={ext}>
                {isAr ? "نموذج التواصل" : "Contact form"}
              </Link>
            </p>
            <p>
              {isAr
                ? "إذا غيّرنا هذه السياسة سنحدّث التاريخ أعلى الصفحة."
                : "If we change this policy, we will update the date at the top of this page."}
            </p>
          </Block>
        </div>
      </main>

      <Footer />
    </div>
  );
}
