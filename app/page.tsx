"use client";

import Option from "@/components/dropdown/Option";
import Select from "@/components/dropdown/Select";
import htmlSnippet from "@/lib/htmlSnippet";
import { SupportedLanguage } from "@/lib/supportedLanguages";
import Editor, { Theme } from "@monaco-editor/react";
import { useState } from "react";

export default function Home() {
  const [editorLang, setEditorLang] = useState<SupportedLanguage>("HTML");
  const [editorTheme, setEditorTheme] = useState<Theme>("light");

  const themes: Theme[] = ["light", "vs-dark"];
  const supportedLanguages: SupportedLanguage[] = [
    "TypeScript",
    "JavaScript",
    "CSS",
    "LESS",
    "SCSS",
    "JSON",
    "HTML",
  ];
  const langOptions: { textContent: SupportedLanguage; value: string }[] = [];
  supportedLanguages.map((lang: SupportedLanguage) =>
    langOptions.push({ textContent: lang, value: lang.toLowerCase() }),
  );

  return (
    <>
      <Editor
        className="max-w-[872px] h-full rounded-full mx-auto px-2.5 w-full"
        defaultLanguage={editorLang}
        height="60vh"
        theme={editorTheme}
        options={{
          padding: { top: 8, bottom: 8 },
          fontSize: 11,
          minimap: { enabled: false },
        }}
        defaultValue={htmlSnippet}
      />

      <section className="max-w-[872px] m-auto px-2.5 w-full">
        <div className="flex gap-4">
          <Select label={editorLang}>
            {langOptions?.map((opt, idx) => (
              <Option
                textContent={opt.textContent}
                value={opt.value}
                key={idx}
                onClick={() => setEditorLang(opt.value as SupportedLanguage)}
              />
            ))}
          </Select>
          <Select label={editorTheme.toUpperCase()}>
            {themes.map((theme, idx) => (
              <Option
                key={idx}
                textContent={theme.toUpperCase()}
                value={theme}
                onClick={() => setEditorTheme(theme)}
              />
            ))}
          </Select>
        </div>
      </section>
    </>
  );
}
