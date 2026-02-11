"use client";

import Option from "@/components/dropdown/Option";
import Select from "@/components/dropdown/Select";
import htmlSnippet from "@/lib/htmlSnippet";
import { SupportedLanguage } from "@/lib/supportedLanguages";
import Editor, { Theme } from "@monaco-editor/react";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const themes: Theme[] = ["light", "vs-dark"];
  const supportedLanguages: SupportedLanguage[] = [
    "HTML",
    "TypeScript",
    "JavaScript",
    "CSS",
    "LESS",
    "SCSS",
    "JSON",
  ];

  const [editorLang, setEditorLang] = useState<SupportedLanguage>(
    supportedLanguages[0]
  );
  const [editorTheme, setEditorTheme] = useState<Theme>(themes[0]);

  const langOptions: { textContent: SupportedLanguage; value: string }[] = [];
  supportedLanguages.map((lang: SupportedLanguage) =>
    langOptions.push({ textContent: lang, value: lang.toLowerCase() })
  );

  const handleSave = () => {};

  return (
    <main
      className={`${
        editorTheme === "light" ? "bg-white" : "bg-black"
      } max-w-[872px] shadow-xl rounded-xl w-full lg:mx-auto p-2 sm:p-4 flex flex-col gap-4`}
    >
      <Editor
        className="w-full"
        defaultLanguage={editorLang.toLowerCase()}
        height="60vh"
        theme={editorTheme}
        options={{
          padding: { top: 8, bottom: 8 },
          fontSize: 11,
          minimap: { enabled: false },
        }}
        defaultValue={htmlSnippet}
      />

      <section className="w-full mx-auto flex items-center justify-between">
        <div className="flex gap-4 items-center">
          <Select
            label={
              supportedLanguages.find(
                (lang) => lang.toLowerCase() === editorLang
              ) || "HTML"
            }
          >
            {langOptions?.map((opt, idx) => (
              <Option
                textContent={opt.textContent}
                value={opt.value}
                key={idx}
                onClick={() =>
                  setEditorLang(
                    opt.textContent.toLowerCase() as SupportedLanguage
                  )
                }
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

        <button
          onClick={() => handleSave()}
          className="flex items-center gap-2 py-2 px-4 text-btn-md font-bold rounded-full text-white bg-blue hover:bg-blue/80 focus:bg-blue/80 transition-all duration-300"
        >
          <Image
            src="/assets/images/share.svg"
            width={16}
            height={16}
            alt="Share icon"
          />
          Share
        </button>
      </section>
    </main>
  );
}
