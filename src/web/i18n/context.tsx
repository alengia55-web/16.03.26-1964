import { createContext, useContext, useMemo } from "react";
import { type Lang, translations, LANGUAGES } from "./translations";

const LangContext = createContext<{ lang: Lang; t: typeof translations["en"]; basePath: string }>({
  lang: "en",
  t: translations.en,
  basePath: "",
});

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const value = useMemo(() => ({
    lang,
    t: translations[lang],
    basePath: lang === "en" ? "" : `/${lang}`,
  }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function getLangFromPath(path: string): Lang {
  const segment = path.split("/")[1];
  if (segment && LANGUAGES.some(l => l.code === segment)) {
    return segment as Lang;
  }
  return "en";
}

export { LANGUAGES };
export type { Lang };
