import { COMPANY } from "@/data/company";

/** Official ENTEC profiles (confirmed by the owner). Icons are inline SVG paths, no extra requests. */
const ICONS: Record<string, { label: string; d: string }> = {
  facebook: { label: "Facebook", d: "M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.3l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z" },
  instagram: { label: "Instagram", d: "M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" },
  youtube: { label: "YouTube", d: "M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9L15.5 12z" },
  tiktok: { label: "TikTok", d: "M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.4 1.4V6.6a4.5 4.5 0 0 1-4.4-4.6z" },
  telegram: { label: "Telegram", d: "M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.7.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.3-.1-.5-.6-.2L6.5 13.1l-4.7-1.5c-1-.3-1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.4 1.3z" },
  x: { label: "X", d: "M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.5z" },
  snapchat: { label: "Snapchat", d: "M12 2.5c2.9 0 5.2 2.3 5.2 5.2v2.4c.4.2.9.2 1.4 0 .5-.2 1 .2.8.7-.2.6-1.4.9-2 1.2.6 1.6 2 3.1 3.6 3.6.4.1.4.6 0 .8-.7.3-1.6.4-1.9.6-.2.3-.1.9-.5 1-.6.2-1.3-.2-2.3 0-1.2.2-1.9 1.6-4.3 1.6s-3.1-1.4-4.3-1.6c-1-.2-1.7.2-2.3 0-.4-.1-.3-.7-.5-1-.3-.2-1.2-.3-1.9-.6-.4-.2-.4-.7 0-.8 1.6-.5 3-2 3.6-3.6-.6-.3-1.8-.6-2-1.2-.2-.5.3-.9.8-.7.5.2 1 .2 1.4 0V7.7C6.8 4.8 9.1 2.5 12 2.5z" },
  whatsapp: { label: "WhatsApp", d: "M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.7 2.6 4.1 3.6 1.5.7 2.1.7 2.9.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z" },
};

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {Object.entries(COMPANY.social).map(([key, href]) => {
        const icon = ICONS[key];
        if (!icon) return null;
        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`ENTEC on ${icon.label}`}
            title={icon.label}
            className="flex size-8 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.04] text-slate-500 dark:text-slate-400 transition-colors hover:border-primary/50 hover:text-primary"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d={icon.d} />
            </svg>
          </a>
        );
      })}
    </div>
  );
}
