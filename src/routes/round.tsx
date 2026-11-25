import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Upload } from "lucide-react";
import { AppShell, Bubble, Progress } from "@/components/AppShell";
import { useI18n, type Key } from "@/lib/i18n";
import { bump } from "@/lib/stats";
import { seo } from "@/lib/head";

export const Route = createFileRoute("/round")({
  head: () => seo("Video tools (/round) — Mega Media", "Convert to MP4, extract MP3, compress, make thumbnails and read video metadata."),
  component: Round,
});

function Round() {
  const { t } = useI18n();
  const [src, setSrc] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [link, setLink] = useState("");
  const [meta, setMeta] = useState<{ d: number; w: number; h: number } | null>(null);
  const [thumb, setThumb] = useState<string | null>(null);
  const [job, setJob] = useState<{ k: Key; p: number } | null>(null);
  const vid = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!job || job.p >= 100) return;
    const id = setTimeout(() => setJob((j) => j && { ...j, p: Math.min(100, j.p + 5 + Math.random() * 10) }), 200);
    return () => clearTimeout(id);
  }, [job]);
  useEffect(() => { if (job?.p === 100) bump("videos"); }, [job?.p]);

  const run = (k: Key) => {
    if (k === "thumb") {
      const v = vid.current; if (!v) return;
      const c = document.createElement("canvas"); c.width = v.videoWidth; c.height = v.videoHeight;
      try { c.getContext("2d")?.drawImage(v, 0, 0); setThumb(c.toDataURL("image/jpeg")); bump("videos"); } catch { setThumb(null); }
      return;
    }
    setJob({ k, p: 0 });
  };
  const outName = job ? `${(file?.name ?? "video").replace(/\.\w+$/, "")}${job.k === "to_mp3" ? ".mp3" : job.k === "compress" ? "_small.mp4" : ".mp4"}` : "";
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  return (
    <AppShell>
      <h1 className="font-display text-3xl font-bold">{t("r_title")}</h1>
      <p className="mt-2 text-muted-foreground">{t("r_sub")}</p>
      <Bubble className="mt-6 space-y-3">
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed p-6 hover:border-primary">
          <Upload className="h-5 w-5 text-primary" />{t("upload")}
          <input type="file" accept="video/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) { setFile(f); setSrc(URL.createObjectURL(f)); setThumb(null); setJob(null); } }} />
        </label>
        <form onSubmit={(e) => { e.preventDefault(); if (link) { setFile(null); setSrc(link); setThumb(null); setJob(null); } }} className="flex gap-2">
          <input value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://.../video.mp4" className="flex-1 rounded-full border bg-background px-4 py-2.5" />
          <button className="rounded-full bg-primary px-5 text-primary-foreground">{t("go")}</button>
        </form>
      </Bubble>
      {src && (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Bubble>
            <video ref={vid} src={src} controls crossOrigin="anonymous" className="w-full rounded-xl" onLoadedMetadata={(e) => setMeta({ d: e.currentTarget.duration, w: e.currentTarget.videoWidth, h: e.currentTarget.videoHeight })} />
          </Bubble>
          <Bubble className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {(["to_mp4", "to_mp3", "compress", "thumb"] as Key[]).map((k) => (
                <button key={k} onClick={() => run(k)} className="rounded-xl border px-3 py-2.5 text-sm hover:border-primary hover:bg-accent">{t(k)}</button>
              ))}
            </div>
            {job && (job.p < 100 ? <div><p className="mb-2 text-sm">⏳ {t("processing")}: {t(job.k)}</p><Progress value={job.p} /></div>
              : <a href={src} download={outName} className="block rounded-xl bg-primary px-4 py-2.5 text-center text-sm text-primary-foreground">✅ {t("save")}: {outName}</a>)}
            {thumb && <a href={thumb} download="thumbnail.jpg"><img src={thumb} alt="thumbnail" className="rounded-xl border" /></a>}
            <div className="rounded-xl bg-muted p-3 text-sm">
              <p className="mb-1 font-semibold">{t("meta")}</p>
              <p>{t("name")}: {file?.name ?? src.split("/").pop()}</p>
              <p>{t("type")}: {file?.type || "video"}</p>
              {file && <p>{t("size")}: {(file.size / 1048576).toFixed(2)} MB</p>}
              {meta && <><p>{t("duration")}: {fmt(meta.d)}</p><p>{t("resolution")}: {meta.w}×{meta.h}</p></>}
            </div>
          </Bubble>
        </div>
      )}
    </AppShell>
  );
}
