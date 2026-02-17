"use client";

import Option from "@/components/dropdown/Option";
import Select from "@/components/dropdown/Select";
import saveCodeSnippet from "@/lib/actions/save";
import htmlSnippet from "@/lib/snippets/html";
import {
  SupportedLanguage,
  supportedLanguages,
} from "@/lib/supportedLanguages";
import Editor, { Theme } from "@monaco-editor/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LOCAL_STORAGE_KEY, SESSION_KEY } from "@/lib/constants";

type NodeCodeStore = { themes: Array<Theme>; theme: Theme };

export default function Home() {
  const [sessionStorage, setSessionStorage] = useState({
    snippet: htmlSnippet,
    language: supportedLanguages[0],
    snippetID: undefined as string | undefined,
  });

  const [localStorage, setLocalStorage] = useState<NodeCodeStore>({
    themes: ["light", "vs-dark"],
    theme: "light",
  });

  // Load Session Storage on Mount
  useEffect(() => {
    const savedSession = window.sessionStorage.getItem(SESSION_KEY);
    if (savedSession) {
      try {
        setSessionStorage(JSON.parse(savedSession));
      } catch (e) {
        console.error("Failed to parse session storage", e);
      }
    }
  }, []);

  // Load Local Storage on Mount
  useEffect(() => {
    const savedLocal = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedLocal) {
      try {
        setLocalStorage(JSON.parse(savedLocal));
      } catch (e) {
        console.error("Failed to parse local storage", e);
      }
    }
  }, []);

  const updateSession = (newState: typeof sessionStorage) => {
    setSessionStorage(newState);
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(newState));
  };

  const updateLocal = (newState: typeof localStorage) => {
    setLocalStorage(newState);
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newState));
  };

  const langOptions: { textContent: SupportedLanguage; value: string }[] = [];
  supportedLanguages.map((lang: SupportedLanguage) =>
    langOptions.push({ textContent: lang, value: lang.toLowerCase() }),
  );

  return (
    <main
      className={`${
        localStorage.theme === "light" ? "bg-white" : "bg-black"
      } max-w-[872px] shadow-xl rounded-xl w-full lg:mx-auto p-2 sm:p-4 flex flex-col gap-4`}
    >
      <Editor
        className="w-full"
        defaultLanguage={sessionStorage.language.toLowerCase()}
        height="60vh"
        theme={localStorage.theme}
        options={{
          padding: { top: 8, bottom: 8 },
          fontSize: 11,
          minimap: { enabled: false },
        }}
        defaultValue={htmlSnippet}
        value={sessionStorage.snippet}
        onChange={(value) =>
          updateSession({ ...sessionStorage, snippet: value || "" })
        }
      />

      <section className="w-full mx-auto flex items-center justify-between">
        <div className="flex gap-4 items-center">
          <Select
            label={
              supportedLanguages.find(
                (lang) => lang.toLowerCase() === sessionStorage.language,
              ) || "HTML"
            }
          >
            {langOptions?.map((opt, idx) => (
              <Option
                textContent={opt.textContent}
                value={opt.value}
                key={idx}
                onClick={() =>
                  updateSession({
                    ...sessionStorage,
                    language:
                      opt.textContent.toLowerCase() as SupportedLanguage,
                  })
                }
              />
            ))}
          </Select>
          <Select label={localStorage.theme.toUpperCase()}>
            {localStorage.themes.map((theme, idx) => (
              <Option
                key={idx}
                textContent={theme.toUpperCase()}
                value={theme}
                onClick={() =>
                  updateLocal({
                    ...localStorage,
                    theme,
                  })
                }
              />
            ))}
          </Select>
        </div>

        <div className="flex items-center gap-4">
          {sessionStorage.snippetID && (
            <span className="text-gray-200 font-medium text-btn-sm w-fit flex items-center gap-2">
              <Image
                src="assets/images/link.svg"
                width={24}
                height={24}
                alt="Link icon"
              />
              .../{sessionStorage.snippetID}
            </span>
          )}

          <button
            disabled={sessionStorage.snippetID !== undefined}
            onClick={async () => {
              await saveCodeSnippet({
                code: sessionStorage.snippet,
                language: sessionStorage.language,
              });
            }}
            className="flex items-center gap-2 py-2 px-4 text-btn-md font-bold rounded-full text-white bg-blue disabled:bg-gray-200 hover:bg-blue/80 focus:bg-blue/80 transition-all duration-300"
          >
            <Image
              src="/assets/images/share.svg"
              width={16}
              height={16}
              alt="Share icon"
            />
            Share
          </button>
        </div>
      </section>
    </main>
  );
}
