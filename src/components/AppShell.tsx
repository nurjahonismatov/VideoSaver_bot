import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Download, Music, Film, BarChart3, BookOpen, Shield, Moon, Sun, Send } from "lucide-react";
import { LANGS, useI18n } from "@/lib/i18n";

export function AppShell({ children }: { children: ReactNode }) {
  const { t, lang, setLang } = useI18n();
  const [dark, setDark] = useState(false);
  useEffect(() => { const d = localStorage.getItem("theme") === "dark"; setDark(d); document.documentElement.classList.toggle("dark", d); }, []);
  const toggle = () => { const d = !dark; setDark(d); localStorage.setItem("theme", d ? "dark" : "light"); document.documentElement.classList.toggle("dark", d); };
  const nav = [
    { to: "/", icon: Download, k: "nav_dl" }, { to: "/music", icon: Music, k: "nav_music" }, { to: "/round", icon: Film, k: "nav_round" },
    { to: "/admin", icon: BarChart3, k: "nav_admin" }, { to: "/guide", icon: BookOpen, k: "nav_guide" }, { to: "/privacy", icon: Shield, k: "nav_privacy" },
  ] as const;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b bg-card/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground"><Send className="h-4 w-4" /></span>
            {t("brand")}
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value as typeof lang)} className="rounded-full border bg-background px-3 py-1.5 text-sm">
              {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
            <button aria-label="Theme" onClick={toggle} className="grid h-9 w-9 place-items-center rounded-full border hover:bg-accent">{dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}</button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 pb-2">
          {nav.map(({ to, icon: I, k }) => (
            <Link key={to} to={to} activeOptions={{ exact: true }} className="flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted-foreground hover:bg-accent" activeProps={{ className: "bg-primary text-primary-foreground hover:bg-primary" }}>
              <I className="h-4 w-4" />{t(k)}
            </Link>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      <footer className="border-t py-6 text-center text-xs text-muted-foreground">© 2026 Mega Media · @MegaMediaBot</footer>
    </div>
  );
}

export function Bubble({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border bg-card p-5 shadow-sm ${className}`}>{children}</div>;
}

export function Progress({ value }: { value: number }) {
  return <div className="h-2 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-primary transition-all" style={{ width: `${value}%` }} /></div>;
}
