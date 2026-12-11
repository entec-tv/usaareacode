import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertTriangle, CheckCircle2, Flag, Loader2, MessageSquareWarning, Search, ShieldCheck } from "lucide-react";
import {
  CATEGORIES,
  COMMENT_MAX,
  categoryLabel,
  parseNanpNumber,
  type CallCategory,
  type PublicReport,
  type RecentReport,
} from "@/lib/who-called/shared";
import { flagNumberReport, requestNumberRemoval, submitNumberReport } from "@/lib/who-called/api";

const TONE: Record<string, string> = {
  danger: "bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30",
  warn: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
  neutral: "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/25",
  safe: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
};

export function CategoryBadge({ id, isAr }: { id: string; isAr: boolean }) {
  const tone = CATEGORIES.find((c) => c.id === id)?.tone ?? "neutral";
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${TONE[tone]}`}>
      {categoryLabel(id, isAr)}
    </span>
  );
}

export function formatDate(iso: string, isAr: boolean) {
  try {
    return new Intl.DateTimeFormat(isAr ? "ar" : "en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

/* ───────── Lookup form ───────── */

export function NumberLookupForm({ isAr, npa, autoFocus }: { isAr: boolean; npa?: string | undefined; autoFocus?: boolean }) {
  const navigate = useNavigate();
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = value.replace(/\D/g, "");
    const parsed = parseNanpNumber(npa && digits.length === 7 ? `${npa}${digits}` : digits);
    if (!parsed) {
      setError(
        isAr
          ? "أدخل رقماً أمريكياً أو كندياً صحيحاً من 10 أرقام، مثل 212-555-0123."
          : "Enter a valid 10-digit US or Canada number, e.g. 212-555-0123.",
      );
      return;
    }
    setError(null);
    void navigate({ to: "/number/$phone", params: { phone: parsed.slug } });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-2" role="search">
      <label htmlFor={`wcm-lookup-${npa ?? "any"}`} className="sr-only">
        {isAr ? "رقم الهاتف" : "Phone number"}
      </label>
      <div className="flex gap-2">
        <div className="relative flex-1">
          {npa && (
            <span className="absolute inset-y-0 start-3 flex items-center font-mono text-sm text-muted-foreground" dir="ltr">
              ({npa})
            </span>
          )}
          <input
            id={`wcm-lookup-${npa ?? "any"}`}
            type="tel"
            inputMode="tel"
            dir="ltr"
            autoComplete="off"
            autoFocus={autoFocus}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={npa ? "555-0123" : "212-555-0123"}
            className={`w-full h-11 rounded-xl border border-border bg-background/80 ${npa ? "ps-16" : "ps-3"} pe-3 font-mono text-base focus:outline-none focus:ring-2 focus:ring-primary/50`}
          />
        </div>
        <button type="submit" className="btn-primary inline-flex items-center gap-1.5 h-11 px-4">
          <Search className="size-4" />
          {isAr ? "ابحث" : "Look up"}
        </button>
      </div>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </form>
  );
}

/* ───────── Report form ───────── */

export function ReportForm({
  number,
  isAr,
  onSubmitted,
}: {
  number: string;
  isAr: boolean;
  onSubmitted: (r: PublicReport | null) => void;
}) {
  const [category, setCategory] = useState<CallCategory | "">("");
  const [comment, setComment] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const startedAt = useRef<number>(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!category) {
      setMsg({ kind: "err", text: isAr ? "اختر نوع المكالمة." : "Choose what kind of call it was." });
      return;
    }
    setBusy(true);
    setMsg(null);
    try {
      const res = await submitNumberReport({
        data: { number, category, comment, website, elapsedMs: Date.now() - startedAt.current },
      });
      if (res.ok) {
        const note = res.removedPersonalInfo
          ? isAr
            ? " أزلنا بيانات شخصية (أسماء أو أرقام أو روابط) من تعليقك."
            : " We removed personal details (names, numbers or links) from your comment."
          : "";
        setMsg({
          kind: "ok",
          text:
            res.status === "visible"
              ? (isAr ? "شكراً! نُشر بلاغك." : "Thanks! Your report is published.") + note
              : (isAr ? "شكراً! سيظهر بلاغك بعد المراجعة." : "Thanks! Your report will appear after review.") + note,
        });
        setCategory("");
        setComment("");
        onSubmitted(res.status === "visible" ? (res.report ?? null) : null);
      } else {
        const text =
          res.error === "duplicate"
            ? isAr
              ? "أبلغت عن هذا الرقم اليوم بالفعل."
              : "You already reported this number today."
            : res.error === "rate_limited"
              ? isAr
                ? "وصلت إلى الحد اليومي للبلاغات. حاول غداً."
                : "You reached today's report limit. Please try again tomorrow."
              : res.error === "invalid"
                ? isAr
                  ? "تحقق من البيانات وحاول مرة أخرى."
                  : "Please check the form and try again."
                : isAr
                  ? "تعذر الإرسال الآن. حاول بعد قليل."
                  : "Could not send right now. Please try again shortly.";
        setMsg({ kind: "err", text });
      }
    } catch {
      setMsg({ kind: "err", text: isAr ? "تعذر الإرسال الآن. حاول بعد قليل." : "Could not send right now. Please try again shortly." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4" aria-labelledby="wcm-report-heading">
      <fieldset>
        <legend className="text-sm font-semibold mb-2">{isAr ? "ما نوع المكالمة؟" : "What kind of call was it?"}</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CATEGORIES.map((c) => (
            <label
              key={c.id}
              className={`cursor-pointer rounded-xl border px-3 py-2 text-xs sm:text-sm font-medium text-center transition-colors ${
                category === c.id ? "border-primary bg-primary/10 text-foreground" : "border-border hover:border-primary/50 text-muted-foreground"
              }`}
            >
              <input
                type="radio"
                name="wcm-category"
                value={c.id}
                checked={category === c.id}
                onChange={() => setCategory(c.id)}
                className="sr-only"
              />
              {isAr ? c.ar : c.en}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="wcm-comment" className="text-sm font-semibold block mb-1">
          {isAr ? "ماذا حدث؟ (اختياري)" : "What happened? (optional)"}
        </label>
        <textarea
          id="wcm-comment"
          value={comment}
          maxLength={COMMENT_MAX}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          placeholder={
            isAr
              ? "مثال: رسالة آلية تدّعي أنها من البنك وتطلب رمز التحقق."
              : "Example: Recorded message claiming to be my bank, asked for a verification code."
          }
          className="w-full rounded-xl border border-border bg-background/80 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
        />
        <p className="text-[11px] text-muted-foreground mt-1 flex justify-between gap-2">
          <span>
            {isAr
              ? "لا تكتب أسماء أشخاص أو عناوين أو أرقاماً أخرى. نحذفها تلقائياً."
              : "Don't include people's names, addresses or other numbers. We remove them automatically."}
          </span>
          <span className="font-mono shrink-0">
            {comment.length}/{COMMENT_MAX}
          </span>
        </p>
      </div>

      {/* Honeypot: hidden from people, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className="btn-primary inline-flex items-center gap-2 disabled:opacity-60">
          {busy ? <Loader2 className="size-4 animate-spin" /> : <MessageSquareWarning className="size-4" />}
          {isAr ? "أرسل البلاغ" : "Submit report"}
        </button>
        <p className="text-[11px] text-muted-foreground">
          {isAr ? "بالإرسال توافق على " : "By submitting you agree to the "}
          <Link to="/terms" hash="who-called-me" className="text-primary hover:underline">
            {isAr ? "قواعد البلاغات" : "report rules"}
          </Link>
          .
        </p>
      </div>
      {msg && (
        <p
          role="status"
          className={`text-sm flex items-start gap-2 ${msg.kind === "ok" ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}
        >
          {msg.kind === "ok" ? <CheckCircle2 className="size-4 mt-0.5 shrink-0" /> : <AlertTriangle className="size-4 mt-0.5 shrink-0" />}
          {msg.text}
        </p>
      )}
    </form>
  );
}

/* ───────── Report list ───────── */

export function ReportList({ reports, isAr }: { reports: PublicReport[]; isAr: boolean }) {
  const [flagged, setFlagged] = useState<Set<string>>(new Set());
  const flag = async (id: string) => {
    setFlagged((s) => new Set(s).add(id));
    try {
      await flagNumberReport({ data: { id } });
    } catch {
      /* ignore */
    }
  };
  return (
    <ul className="space-y-3">
      {reports.map((r) => (
        <li key={r.id} className="rounded-xl border border-border/70 bg-background/50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <CategoryBadge id={r.category} isAr={isAr} />
            <time dateTime={r.createdAt} className="text-[11px] text-muted-foreground font-mono">
              {formatDate(r.createdAt, isAr)}
            </time>
          </div>
          {r.comment ? (
            <p className="text-sm text-foreground/90 leading-relaxed break-words" dir="auto">
              {r.comment}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground italic">{isAr ? "بلاغ بدون تعليق" : "Report without a comment"}</p>
          )}
          <div className="mt-2 text-end">
            {flagged.has(r.id) ? (
              <span className="text-[11px] text-muted-foreground">{isAr ? "شكراً، سنراجعه." : "Thanks, we'll review it."}</span>
            ) : (
              <button
                type="button"
                onClick={() => void flag(r.id)}
                className="text-[11px] text-muted-foreground hover:text-red-500 inline-flex items-center gap-1 cursor-pointer"
              >
                <Flag className="size-3" />
                {isAr ? "إبلاغ عن التعليق" : "Flag comment"}
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/* ───────── Recent reports (hub page) ───────── */

export function RecentReportsList({ reports, isAr }: { reports: RecentReport[]; isAr: boolean }) {
  return (
    <ul className="divide-y divide-border/60">
      {reports.map((r) => {
        const p = parseNanpNumber(r.number);
        if (!p) return null;
        return (
          <li key={r.id} className="py-3 flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-4">
            <Link
              to="/number/$phone"
              params={{ phone: p.slug }}
              className="font-mono font-bold text-primary hover:underline shrink-0 sm:w-36"
              dir="ltr"
            >
              {p.display}
            </Link>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <CategoryBadge id={r.category} isAr={isAr} />
                <time dateTime={r.createdAt} className="text-[11px] text-muted-foreground font-mono">
                  {formatDate(r.createdAt, isAr)}
                </time>
              </div>
              <p className="text-sm text-foreground/85 line-clamp-2 break-words" dir="auto">
                {r.comment}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* ───────── Removal request ───────── */

export function RemovalRequestForm({ number, isAr }: { number: string; isAr: boolean }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<null | "ok" | "err" | "invalid">(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await requestNumberRemoval({ data: { number, reason, contact, website } });
      setDone(res.ok ? "ok" : res.error === "invalid" ? "invalid" : "err");
    } catch {
      setDone("err");
    } finally {
      setBusy(false);
    }
  };

  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className="text-xs text-primary hover:underline inline-flex items-center gap-1 cursor-pointer">
        <ShieldCheck className="size-3.5" />
        {isAr ? "هذا رقمك؟ اطلب إزالة البلاغات" : "Is this your number? Request removal"}
      </button>
    );
  }
  if (done === "ok") {
    return (
      <p className="text-sm text-emerald-600 dark:text-emerald-400 flex items-start gap-2" role="status">
        <CheckCircle2 className="size-4 mt-0.5 shrink-0" />
        {isAr
          ? "استلمنا طلبك. نراجع الطلبات عادة خلال 7 أيام عمل."
          : "We received your request. We usually review requests within 7 business days."}
      </p>
    );
  }
  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-border/70 p-4 bg-background/50">
      <p className="text-xs text-muted-foreground">
        {isAr
          ? "إذا كان هذا الرقم لك أو لشركتك وتعتقد أن البلاغات خاطئة، أخبرنا. نراجع كل طلب يدوياً."
          : "If this number belongs to you or your business and you believe the reports are wrong, tell us. Every request is reviewed by hand."}
      </p>
      <div>
        <label htmlFor="wcm-rm-reason" className="text-xs font-semibold block mb-1">
          {isAr ? "السبب" : "Reason"}
        </label>
        <textarea
          id="wcm-rm-reason"
          required
          minLength={10}
          maxLength={1000}
          rows={3}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full rounded-lg border border-border bg-background p-2 text-sm"
        />
      </div>
      <div>
        <label htmlFor="wcm-rm-contact" className="text-xs font-semibold block mb-1">
          {isAr ? "بريدك للرد (اختياري)" : "Your email for a reply (optional)"}
        </label>
        <input
          id="wcm-rm-contact"
          type="email"
          dir="ltr"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className="w-full rounded-lg border border-border bg-background p-2 text-sm"
        />
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
      </div>
      <button type="submit" disabled={busy} className="btn-primary inline-flex items-center gap-2 text-sm disabled:opacity-60">
        {busy && <Loader2 className="size-4 animate-spin" />}
        {isAr ? "أرسل الطلب" : "Send request"}
      </button>
      {done === "invalid" && (
        <p className="text-xs text-red-500">{isAr ? "اكتب سبباً (10 أحرف على الأقل) وبريداً صحيحاً إن أضفته." : "Write a reason (10+ characters) and a valid email if you add one."}</p>
      )}
      {done === "err" && <p className="text-xs text-red-500">{isAr ? "تعذر الإرسال. حاول لاحقاً أو راسلنا." : "Could not send. Try later or email us."}</p>}
    </form>
  );
}
