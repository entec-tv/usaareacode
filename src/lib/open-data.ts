/**
 * Free, citable area code dataset + embeddable lookup widget.
 * Files are generated at build time (see vite.config.ts) into .output/public:
 *   /data/area-codes.csv, /data/area-codes.json, /widget/area-code-lookup.js
 * Everything comes from AREA_CODES (site directory) + NPA_FACTS (NANPA export).
 */
import { AREA_CODE_MAP } from "../data/areaCodes";
import { NPA_FACTS, NPA_FACTS_SOURCE } from "../data/npaFacts";

export const SITE_URL = "https://usaareacodea.com";
export const OPEN_DATA_LICENSE = {
  name: "Creative Commons Attribution 4.0 (CC BY 4.0)",
  url: "https://creativecommons.org/licenses/by/4.0/",
};
export const OPEN_DATA_FILES = {
  csv: "/data/area-codes.csv",
  json: "/data/area-codes.json",
  widget: "/widget/area-code-lookup.js",
};

export interface OpenDataRow {
  area_code: string;
  country: "US" | "CA" | "CARIB" | "TF";
  region_code: string;
  region_name: string;
  main_cities: string;
  time_zone: string;
  time_zone_label: string;
  in_service: string;
  parent_code: string;
  overlay_codes: string;
  local_dialing: string;
  url: string;
}

const COUNTRY_ORDER: Record<string, number> = { US: 0, CA: 1, CARIB: 2, TF: 3 };

export function buildOpenDataRows(): OpenDataRow[] {
  const rows: OpenDataRow[] = [];
  for (const [code, entries] of Object.entries(AREA_CODE_MAP)) {
    const a = entries[0]!;
    const f = NPA_FACTS[code] ?? {};
    const cities = Array.from(new Set(entries.flatMap((e) => e.cities)));
    rows.push({
      area_code: code,
      country: a.country,
      region_code: a.region,
      region_name: a.regionName,
      main_cities: cities.join("; "),
      time_zone: a.timezone,
      time_zone_label: a.tzLabel,
      in_service: f.inService ?? "",
      parent_code: f.parent ?? "",
      overlay_codes: (f.overlays ?? []).join(" "),
      local_dialing: f.localDialing ?? "",
      url: `${SITE_URL}/${code}`,
    });
  }
  return rows.sort(
    (x, y) =>
      (COUNTRY_ORDER[x.country] ?? 9) - (COUNTRY_ORDER[y.country] ?? 9) ||
      x.region_name.localeCompare(y.region_name) ||
      x.area_code.localeCompare(y.area_code),
  );
}

function csvCell(v: string): string {
  return /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
}

export function buildOpenDataCsv(rows = buildOpenDataRows()): string {
  const cols = Object.keys(rows[0]!) as (keyof OpenDataRow)[];
  const lines = [cols.join(",")];
  for (const r of rows) lines.push(cols.map((c) => csvCell(String(r[c]))).join(","));
  return lines.join("\n") + "\n";
}

export function buildOpenDataJson(rows = buildOpenDataRows()): string {
  return JSON.stringify(
    {
      name: "North American area codes (NANP) – USA Area Codes open dataset",
      publisher: "ENTEC LLC – USA Area Codes",
      homepage: `${SITE_URL}/area-code-data`,
      license: OPEN_DATA_LICENSE,
      attribution: `Area code data: USA Area Codes (${SITE_URL})`,
      source: { ...NPA_FACTS_SOURCE },
      generated: new Date().toISOString().slice(0, 10),
      count: rows.length,
      area_codes: rows,
    },
    null,
    1,
  );
}

/** Self-contained script: drop `<div data-usaac-lookup></div>` + this script on any page. */
export function buildWidgetJs(rows = buildOpenDataRows()): string {
  const data: Record<string, [string, string, string]> = {};
  for (const r of rows) {
    data[r.area_code] = [
      r.country === "TF"
        ? "Toll-free (US & Canada)"
        : `${r.region_name}${r.country === "CA" ? ", Canada" : ""}`,
      r.main_cities.split("; ").slice(0, 3).join(", "),
      r.time_zone,
    ];
  }
  return `/*! USA Area Codes lookup widget – ${SITE_URL}/embed – data: NANPA via usaareacodea.com */
(function () {
  var D = ${JSON.stringify(data)};
  var SITE = ${JSON.stringify(SITE_URL)};
  var CSS = ':host{all:initial;display:block;font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#0f172a}' +
    '.w{border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;max-width:420px;box-sizing:border-box}' +
    '.t{font-weight:700;font-size:15px;margin:0 0 8px}' +
    '.f{display:flex;gap:6px}' +
    'input{flex:1;min-width:0;padding:9px 10px;border:1px solid #94a3b8;border-radius:8px;font:inherit;color:inherit}' +
    'button{padding:9px 14px;border:0;border-radius:8px;background:#2563eb;color:#fff;font:inherit;font-weight:600;cursor:pointer}' +
    '.r{margin-top:10px;min-height:20px}.r b{font-size:16px}.m{color:#475569;font-size:13px}' +
    '.r a,.c a{color:#2563eb;text-decoration:none}.c{margin-top:10px;font-size:11px;color:#64748b}';
  function time(tz) {
    try { return new Intl.DateTimeFormat('en-US', { timeZone: tz, hour: 'numeric', minute: '2-digit', weekday: 'short' }).format(new Date()); }
    catch (e) { return ''; }
  }
  function mount(host) {
    if (host.__usaac) return; host.__usaac = 1;
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    root.innerHTML = '<style>' + CSS + '</style><div class="w"><p class="t">Area code lookup</p>' +
      '<form class="f"><input inputmode="numeric" maxlength="14" placeholder="e.g. 212 or (305) 555-0100" aria-label="Area code or phone number">' +
      '<button type="submit">Look up</button></form><div class="r" aria-live="polite"></div>' +
      '<div class="c">Area code data by <a href="' + SITE + '/" target="_blank" rel="noopener">USA Area Codes</a></div></div>';
    var form = root.querySelector('form'), input = root.querySelector('input'), out = root.querySelector('.r');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var digits = String(input.value).replace(/\\D/g, '');
      if (digits[0] === '1') digits = digits.slice(1); // NANP area codes never start with 1
      var code = digits.slice(0, 3), hit = D[code];
      if (digits.length < 3) { out.textContent = 'Enter a 3-digit area code.'; return; }
      if (!hit) { out.innerHTML = '<b>' + code + '</b> <span class="m">is not an assigned area code in the US, Canada or Caribbean.</span>'; return; }
      var t = time(hit[2]);
      out.innerHTML = '<b>' + code + '</b> &ndash; ' + hit[0] + (hit[1] ? '<div class="m">' + hit[1] + '</div>' : '') +
        (t ? '<div class="m">Local time: ' + t + '</div>' : '') +
        '<div class="m"><a href="' + SITE + '/' + code + '" target="_blank" rel="noopener">Full details for area code ' + code + ' &rarr;</a></div>';
    });
  }
  function scan() {
    var els = document.querySelectorAll('[data-usaac-lookup]');
    for (var i = 0; i < els.length; i++) mount(els[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();
`;
}
