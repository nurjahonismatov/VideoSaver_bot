import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Bubble } from "@/components/AppShell";
import { useI18n } from "@/lib/i18n";
import { seo } from "@/lib/head";

export const Route = createFileRoute("/privacy")({
  head: () => seo("Privacy policy — Mega Media", "How Mega Media handles your data."),
  component: Privacy,
});
const text = {
  uz: ["Biz yuklangan fayllaringizni serverda saqlamaymiz — video vositalari to'liq brauzeringizda ishlaydi.", "Til va mavzu sozlamalari faqat qurilmangizda saqlanadi.", "Faqat umumiy, anonim statistika yig'iladi.", "Mualliflik huquqi bilan himoyalangan kontentni yuklashda platforma qoidalariga rioya qiling."],
  ru: ["Мы не храним ваши файлы на сервере — видео инструменты работают в браузере.", "Настройки языка и темы хранятся только на вашем устройстве.", "Собирается только общая анонимная статистика.", "Соблюдайте правила платформ при скачивании защищённого контента."],
  en: ["We don't store your files on a server — video tools run entirely in your browser.", "Language and theme settings are stored only on your device.", "Only aggregate, anonymous statistics are collected.", "Respect platform rules and copyright when downloading content."],
};
function Privacy() {
  const { t, lang } = useI18n();
  return (
    <AppShell>
      <h1 className="font-display text-3xl font-bold">{t("p_title")}</h1>
      <Bubble className="mt-6"><ul className="list-disc space-y-2 pl-5">{text[lang].map((s) => <li key={s}>{s}</li>)}</ul></Bubble>
    </AppShell>
  );
}
