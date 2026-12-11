// "Who called me" — server functions. On the client these compile to RPC
// stubs; the handlers (and firebase-admin) only exist in the server bundle.

import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";

const loadStore = () => import("./store.server");

function clientIp(): string {
  return (
    getRequestHeader("fastly-client-ip") ??
    getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ??
    getRequestHeader("x-real-ip") ??
    "unknown"
  );
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

export const fetchNumberPageData = createServerFn({ method: "GET" })
  .validator((d: { number: string }) => ({ number: str(d?.number, 20).replace(/\D/g, "") }))
  .handler(async ({ data }) => {
    const store = await loadStore();
    return store.getNumberPageData(data.number);
  });

export const fetchRecentReports = createServerFn({ method: "GET" })
  .validator((d: { limit?: number } | undefined) => ({ limit: Math.min(Math.max(Number(d?.limit) || 20, 1), 40) }))
  .handler(async ({ data }) => {
    const store = await loadStore();
    return store.getRecentReports(data.limit);
  });

export const submitNumberReport = createServerFn({ method: "POST" })
  .validator((d: { number: string; category: string; comment: string; website?: string; elapsedMs?: number }) => ({
    number: str(d?.number, 20),
    category: str(d?.category, 30),
    comment: str(d?.comment, 2000),
    website: str(d?.website, 200),
    elapsedMs: Number(d?.elapsedMs) || 0,
  }))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const store = await loadStore();
    return store.submitReport(data, clientIp());
  });

export const flagNumberReport = createServerFn({ method: "POST" })
  .validator((d: { id: string }) => ({ id: str(d?.id, 64) }))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const store = await loadStore();
    return store.flagReport(data.id, clientIp());
  });

export const requestNumberRemoval = createServerFn({ method: "POST" })
  .validator((d: { number: string; reason: string; contact: string; website?: string }) => ({
    number: str(d?.number, 20),
    reason: str(d?.reason, 2000),
    contact: str(d?.contact, 200),
    website: str(d?.website, 200),
  }))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "no-store");
    const store = await loadStore();
    return store.requestRemoval(data, clientIp());
  });
