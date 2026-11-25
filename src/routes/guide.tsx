import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Bubble } from "@/components/AppShell";
import { useI18n } from "@/lib/i18n";
import { seo } from "@/lib/head";

export const Route = createFileRoute("/guide")({
  head: () => seo("User guide — Mega Media", "How to download media, search music and use video tools."),
  component: Guide,
});
const steps = {
  uz: ["Ijtimoiy tarmoqdan havolani nusxalang va Yuklovchi sahifasiga qo'ying.", "Video, Audio yoki Rasm formatini tanlang.", "Musiqa bo'limida qo'shiq nomi yoki ijrochini yozing yoki mikrofonni bosing.", "Video vositalarda videoni yuklang va kerakli amalni tanlang.", "Telegram botda: /start, /round, /lang buyruqlaridan foydalaning."],
  ru: ["Скопируйте ссылку из соцсети и вставьте на странице Загрузчика.", "Выберите формат: Видео, Аудио или Фото.", "В разделе Музыка введите название или исполнителя, либо нажмите микрофон.", "В Видео инструментах загрузите видео и выберите действие.", "В Telegram боте: команды /start, /round, /lang."],
  en: ["Copy a link from a social network and paste it on the Downloader page.", "Pick a format: Video, Audio or Image.", "In Music, type a song or artist, or tap the microphone.", "In Video tools, upload a video and pick an action.", "In the Telegram bot: use /start, /round and /lang."],
};
function Guide() {
  const { t, lang } = useI18n();
  return (
    <AppShell>
      <h1 className="font-display text-3xl font-bold">{t("g_title")}</h1>
      <div className="mt-6 space-y-3">
        {steps[lang].map((s, i) => <Bubble key={i} className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span><p className="pt-1">{s}</p></Bubble>)}
      </div>
    </AppShell>
  );
}
