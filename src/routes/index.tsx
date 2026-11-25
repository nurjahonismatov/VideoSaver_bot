import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Film, Music2, ImageIcon, CheckCircle2 } from "lucide-react";
import { AppShell, Bubble, Progress } from "@/components/AppShell";
import { useI18n } from "@/lib/i18n";
import { bump, detectPlatform, getToggles } from "@/lib/stats";
import { seo } from "@/lib/head";

export const Route = createFileRoute("/")({
  head: () => seo("Mega Media Downloader — Instagram, YouTube, TikTok", "Download video, audio and images from Instagram, YouTube, TikTok, Facebook, Snapchat, Likee and Pinterest."),
  component: Index,
});

type Kind = "video" | "audio" | "image";
function Index() {
  const { t } = useI18n();
  const [url, setUrl] = useState("");
  const [platform, setPlatform] = useState<string | null>(null);
  const [err, setErr] = useState("");
  const [kind, setKind] = useState<Kind | null>(null);
  const [p, setP] = useState(0);
  const [frame, setFrame] = useState(0);
  const total = useRef(0);

  const submit = () => {
    setErr(""); setKind(null);
    const pl = detectPlatform(url);
    if (!pl) { setErr(t("bad_link")); bump("fail"); return; }
    if (!getToggles()[pl]) { setErr(t("disabled")); bump("fail"); return; }
    setPlatform(pl);
  };
  const start = (k: Kind) => { setKind(k); setP(0); total.current = k === "video" ? 24 + Math.random() * 40 : k === "audio" ? 3 + Math.random() * 6 : 0.4 + Math.random() * 2; };
  useEffect(() => {
    if (!kind || p >= 100) return;
    const id = setTimeout(() => { setP((v) => Math.min(100, v + 3 + Math.random() * 9)); setFrame((f) => f + 1); }, 220);
    return () => clearTimeout(id);
  }, [kind, p]);
  useEffect(() => { if (p >= 100) bump("ok"); }, [p]);

  const opts: { k: Kind; icon: typeof Film }[] = [{ k: "video", icon: Film }, { k: "audio", icon: Music2 }, { k: "image", icon: ImageIcon }];
  const reset = () => { setUrl(""); setPlatform(null); setKind(null); setP(0); };
  const mb = total.current;

  return (
    <AppShell>
      <h1 className="font-display text-3xl font-bold md:text-4xl">{t("dl_title")}</h1>
      <p className="mt-2 text-muted-foreground">{t("dl_sub")}</p>
      <Bubble className="mt-6">
        <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="flex flex-col gap-2 sm:flex-row">
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder={t("paste")} className="flex-1 rounded-full border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
          <button className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">{t("go")}</button>
        </form>
        {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
      </Bubble>

      {platform && !kind && (
        <Bubble className="mt-4">
          <p className="text-sm text-muted-foreground">{t("detected")}: <b className="text-foreground">{platform}</b></p>
          <p className="mt-1 font-semibold">{t("choose")}</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {opts.map(({ k, icon: I }) => (
              <button key={k} onClick={() => start(k)} className="flex flex-col items-center gap-2 rounded-xl border p-4 hover:border-primary hover:bg-accent"><I className="h-6 w-6 text-primary" />{t(k)}</button>
            ))}
          </div>
        </Bubble>
      )}

      {kind && (
        <Bubble className="mt-4">
          {p < 100 ? (
            <>
              <p className="flex items-center gap-2 font-medium"><span className="text-2xl">{frame % 2 ? "⌛" : "⏳"}</span>{t("waiting")}{".".repeat((frame % 3) + 1)}</p>
              <div className="mt-4"><Progress value={p} /></div>
              <div className="mt-2 flex justify-between text-sm text-muted-foreground">
                <span>{Math.round(p)}%</span>
                <span>{t("speed")}: {(1.5 + Math.random() * 4).toFixed(1)} MB/s</span>
                <span>{t("size")}: {((mb * p) / 100).toFixed(1)} / {mb.toFixed(1)} MB</span>
              </div>
            </>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary" /><b>{t("done")}</b>
              <span className="text-sm text-muted-foreground">{platform} · {t(kind)} · {mb.toFixed(1)} MB</span>
              <div className="ml-auto flex gap-2">
                <a href={url} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground">{t("save")}</a>
                <button onClick={reset} className="rounded-full border px-4 py-2 text-sm">{t("again")}</button>
              </div>
            </div>
          )}
        </Bubble>
      )}
    </AppShell>
  );
}
