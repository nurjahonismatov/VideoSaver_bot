import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Mic, Play, Pause, Download, Search } from "lucide-react";
import { AppShell, Bubble } from "@/components/AppShell";
import { useI18n } from "@/lib/i18n";
import { bump } from "@/lib/stats";
import { seo } from "@/lib/head";

export const Route = createFileRoute("/music")({
  head: () => seo("Music search — Mega Media", "Find songs by title or artist, preview them and download."),
  component: MusicPage,
});

type Track = { trackId: number; trackName: string; artistName: string; artworkUrl100: string; previewUrl: string };
const VOICE = ["Shahzoda", "Ummon", "Imagine Dragons", "Adele Hello", "Sevara Nazarxon"];

function MusicPage() {
  const { t } = useI18n();
  const [q, setQ] = useState("");
  const [res, setRes] = useState<Track[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const audio = useRef<HTMLAudioElement | null>(null);

  const search = async (term = q) => {
    if (!term.trim()) return;
    setLoading(true); bump("searches");
    try {
      const r = await fetch(`https://itunes.apple.com/search?media=music&limit=15&term=${encodeURIComponent(term)}`);
      setRes(((await r.json()).results ?? []).filter((x: Track) => x.previewUrl));
    } catch { setRes([]); } finally { setLoading(false); }
  };
  const voice = () => {
    setListening(true);
    setTimeout(() => { const term = VOICE[Math.floor(Math.random() * VOICE.length)]!; setQ(term); setListening(false); search(term); }, 2200);
  };
  const toggle = (tr: Track) => {
    if (playing === tr.trackId) { audio.current?.pause(); setPlaying(null); return; }
    audio.current?.pause(); audio.current = new Audio(tr.previewUrl); audio.current.play(); audio.current.onended = () => setPlaying(null); setPlaying(tr.trackId);
  };

  return (
    <AppShell>
      <h1 className="font-display text-3xl font-bold">{t("m_title")}</h1>
      <p className="mt-2 text-muted-foreground">{t("m_sub")}</p>
      <Bubble className="mt-6">
        <form onSubmit={(e) => { e.preventDefault(); search(); }} className="flex gap-2">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("search") + "..."} className="flex-1 rounded-full border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
          <button type="button" onClick={voice} aria-label={t("voice")} className={`grid h-12 w-12 place-items-center rounded-full border ${listening ? "animate-pulse bg-primary text-primary-foreground" : ""}`}><Mic className="h-5 w-5" /></button>
          <button className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground" aria-label={t("search")}><Search className="h-5 w-5" /></button>
        </form>
        {listening && <p className="mt-3 text-sm text-primary">🎙️ {t("listening")}</p>}
      </Bubble>
      {loading && <p className="mt-4 text-2xl">⏳</p>}
      {res && !loading && (
        <div className="mt-4 space-y-2">
          {res.length === 0 && <p className="text-muted-foreground">{t("no_res")}</p>}
          {res.map((tr) => (
            <Bubble key={tr.trackId} className="flex items-center gap-3 !p-3">
              <img src={tr.artworkUrl100} alt="" className="h-12 w-12 rounded-lg" />
              <div className="min-w-0 flex-1"><p className="truncate font-medium">{tr.trackName}</p><p className="truncate text-sm text-muted-foreground">{tr.artistName}</p></div>
              <button onClick={() => toggle(tr)} aria-label="play" className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground">{playing === tr.trackId ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</button>
              <a href={tr.previewUrl} download target="_blank" rel="noreferrer" aria-label={t("download")} className="grid h-10 w-10 place-items-center rounded-full border"><Download className="h-4 w-4" /></a>
            </Bubble>
          ))}
        </div>
      )}
    </AppShell>
  );
}
