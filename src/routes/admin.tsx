import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Users, CheckCircle2, XCircle, Music, Film } from "lucide-react";
import { AppShell, Bubble } from "@/components/AppShell";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";
import { getStats, getToggles, PLATFORMS, resetStats, setToggles, type Stats } from "@/lib/stats";
import { seo } from "@/lib/head";

export const Route = createFileRoute("/admin")({
  head: () => seo("Admin dashboard — Mega Media", "Live usage statistics and platform controls."),
  component: Admin,
});

function Admin() {
  const { t } = useI18n();
  const [s, setS] = useState<Stats | null>(null);
  const [tg, setTg] = useState<Record<string, boolean>>({});
  useEffect(() => { setS(getStats()); setTg(getToggles()); const id = setInterval(() => setS(getStats()), 2000); return () => clearInterval(id); }, []);
  const cards = [
    { k: "users", i: Users }, { k: "ok", i: CheckCircle2 }, { k: "fail", i: XCircle }, { k: "searches", i: Music }, { k: "videos", i: Film },
  ] as const;
  return (
    <AppShell>
      <h1 className="font-display text-3xl font-bold">{t("a_title")}</h1>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
        {cards.map(({ k, i: I }) => (
          <Bubble key={k}><I className="h-5 w-5 text-primary" /><p className="mt-3 font-display text-2xl font-bold">{s ? s[k].toLocaleString() : "—"}</p><p className="text-xs text-muted-foreground">{t(k)}</p></Bubble>
        ))}
      </div>
      <Bubble className="mt-6">
        <h2 className="mb-3 font-semibold">{t("platforms")}</h2>
        <div className="divide-y">
          {PLATFORMS.map((p) => (
            <div key={p} className="flex items-center justify-between py-2.5">
              <span>{p}</span>
              <Switch checked={tg[p] ?? true} onCheckedChange={(v) => { const n = { ...tg, [p]: v }; setTg(n); setToggles(n); }} />
            </div>
          ))}
        </div>
      </Bubble>
      <button onClick={() => { resetStats(); setS(getStats()); }} className="mt-4 rounded-full border px-4 py-2 text-sm">{t("reset")}</button>
    </AppShell>
  );
}
