import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "uz" | "ru" | "en";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "uz", label: "O'zbek" },
  { code: "ru", label: "Русский" },
  { code: "en", label: "English" },
];

const dict = {
  uz: {
    brand: "Mega Media", nav_dl: "Yuklovchi", nav_music: "Musiqa", nav_round: "Video vositalar", nav_admin: "Admin", nav_guide: "Qo'llanma", nav_privacy: "Maxfiylik",
    dl_title: "Istalgan havoladan media yuklang", dl_sub: "Instagram, YouTube, TikTok, Facebook, Snapchat, Likee, Pinterest",
    paste: "Havolani shu yerga qo'ying...", go: "Davom etish", choose: "Formatni tanlang", video: "Video", audio: "Audio", image: "Rasm",
    waiting: "Iltimos kuting, tayyorlanmoqda", speed: "Tezlik", size: "Hajm", done: "Tayyor!", save: "Faylni saqlash", again: "Yangi havola",
    bad_link: "Qo'llab-quvvatlanmaydigan havola", disabled: "Bu platforma vaqtincha o'chirilgan", detected: "Aniqlandi",
    m_title: "Aqlli musiqa qidiruvi", m_sub: "Qo'shiq nomi, ijrochi yoki so'rov bo'yicha qidiring", search: "Qidirish", voice: "Ovozli qidiruv", listening: "Tinglanmoqda...", no_res: "Hech narsa topilmadi", download: "Yuklab olish",
    r_title: "Video vositalar (/round)", r_sub: "Videoni yuklang yoki havolasini qo'ying", upload: "Video tanlash", to_mp4: "MP4 ga o'girish", to_mp3: "MP3 ajratish", compress: "Siqish", thumb: "Muqova yaratish", meta: "Metama'lumotlar", duration: "Davomiylik", resolution: "O'lcham", type: "Turi", name: "Nomi", processing: "Ishlanmoqda",
    a_title: "Admin paneli", users: "Jami foydalanuvchilar", ok: "Muvaffaqiyatli yuklashlar", fail: "Muvaffaqiyatsiz", searches: "Musiqa qidiruvlari", videos: "Ishlangan videolar", platforms: "Platformalar", reset: "Statistikani tozalash",
    g_title: "Foydalanish qo'llanmasi", p_title: "Maxfiylik siyosati",
  },
  ru: {
    brand: "Mega Media", nav_dl: "Загрузчик", nav_music: "Музыка", nav_round: "Видео", nav_admin: "Админ", nav_guide: "Гайд", nav_privacy: "Конфиденциальность",
    dl_title: "Скачивайте медиа по любой ссылке", dl_sub: "Instagram, YouTube, TikTok, Facebook, Snapchat, Likee, Pinterest",
    paste: "Вставьте ссылку...", go: "Продолжить", choose: "Выберите формат", video: "Видео", audio: "Аудио", image: "Фото",
    waiting: "Пожалуйста, подождите, идёт подготовка", speed: "Скорость", size: "Размер", done: "Готово!", save: "Сохранить файл", again: "Новая ссылка",
    bad_link: "Ссылка не поддерживается", disabled: "Платформа временно отключена", detected: "Определено",
    m_title: "Умный поиск музыки", m_sub: "Ищите по названию, исполнителю или запросу", search: "Найти", voice: "Голосовой поиск", listening: "Слушаю...", no_res: "Ничего не найдено", download: "Скачать",
    r_title: "Видео инструменты (/round)", r_sub: "Загрузите видео или вставьте ссылку", upload: "Выбрать видео", to_mp4: "Конвертировать в MP4", to_mp3: "Извлечь MP3", compress: "Сжать", thumb: "Создать превью", meta: "Метаданные", duration: "Длительность", resolution: "Разрешение", type: "Тип", name: "Имя", processing: "Обработка",
    a_title: "Панель администратора", users: "Всего пользователей", ok: "Успешные загрузки", fail: "Неудачные", searches: "Поиски музыки", videos: "Обработано видео", platforms: "Платформы", reset: "Сбросить статистику",
    g_title: "Руководство пользователя", p_title: "Политика конфиденциальности",
  },
  en: {
    brand: "Mega Media", nav_dl: "Downloader", nav_music: "Music", nav_round: "Video tools", nav_admin: "Admin", nav_guide: "Guide", nav_privacy: "Privacy",
    dl_title: "Download media from any link", dl_sub: "Instagram, YouTube, TikTok, Facebook, Snapchat, Likee, Pinterest",
    paste: "Paste a link here...", go: "Continue", choose: "Choose a format", video: "Video", audio: "Audio", image: "Image",
    waiting: "Please wait, preparing your file", speed: "Speed", size: "Size", done: "Done!", save: "Save file", again: "New link",
    bad_link: "Unsupported link", disabled: "This platform is temporarily disabled", detected: "Detected",
    m_title: "Smart music search", m_sub: "Search by song title, artist or any query", search: "Search", voice: "Voice search", listening: "Listening...", no_res: "Nothing found", download: "Download",
    r_title: "Video tools (/round)", r_sub: "Upload a video or paste its link", upload: "Choose video", to_mp4: "Convert to MP4", to_mp3: "Extract MP3", compress: "Compress", thumb: "Generate thumbnail", meta: "Metadata", duration: "Duration", resolution: "Resolution", type: "Type", name: "Name", processing: "Processing",
    a_title: "Admin dashboard", users: "Total users", ok: "Successful downloads", fail: "Failed downloads", searches: "Music searches", videos: "Processed videos", platforms: "Platforms", reset: "Reset statistics",
    g_title: "User guide", p_title: "Privacy policy",
  },
} as const;
export type Key = keyof typeof dict.uz;

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: (k: Key) => string }>({ lang: "uz", setLang: () => {}, t: (k) => dict.uz[k] });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangS] = useState<Lang>("uz");
  useEffect(() => { const s = localStorage.getItem("lang") as Lang | null; if (s && s in dict) setLangS(s); }, []);
  const setLang = (l: Lang) => { setLangS(l); localStorage.setItem("lang", l); document.documentElement.lang = l; };
  return <Ctx.Provider value={{ lang, setLang, t: (k) => dict[lang][k] }}>{children}</Ctx.Provider>;
}
export const useI18n = () => useContext(Ctx);
