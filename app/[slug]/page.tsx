"use client";

import Image from "next/image";
import Select from "@/components/dropdown/Select";
import Option from "@/components/dropdown/Option";
import htmlSnippet from "@/lib/snippets/html";
import {
  SupportedLanguage,
  supportedLanguages,
} from "@/lib/supportedLanguages";
import { Editor, Theme } from "@monaco-editor/react";
import { useEffect, useState } from "react";
import { CodeSnippet } from "@/lib/generated/prisma/client";
import React from "react";
import { LOCAL_STORAGE_KEY, SESSION_KEY } from "@/lib/constants";
import { toast } from "react-hot-toast";
interface Props {
  params: Promise<{ slug: string }>;
}

const notifyCopied = () => {
  toast.success("Copied to clipboard");
};

type NodeCodeStore = { themes: Array<Theme>; theme: Theme };

export default function Page({ params }: Props) {
  const { slug } = React.use(params);

  const [sessionStorage, setSessionStorage] = useState({
    snippet: "" as string,
    language: "" as SupportedLanguage,
    snippetID: "" as string,
  });

  const [noteCodeStore, setNoteCodeStore] = useState<NodeCodeStore>({
    themes: ["light", "vs-dark"],
    theme: "light",
  });

  useEffect(() => {
    const saved = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setNoteCodeStore(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse local storage", e);
      }
    }
  }, []);

  useEffect(() => {
    const fetchSnippet = async () => {
      // 1. Load from Session Storage immediately if available
      const savedSession = window.sessionStorage.getItem(
        `${SESSION_KEY}${slug}`,
      );
      let initialSession = {
        snippet: "",
        language: "" as SupportedLanguage,
        snippetID: "",
      };

      if (savedSession) {
        try {
          initialSession = JSON.parse(savedSession);
          // Set state immediately from session to avoid flicker if possible,
          // though strict mode might cause double render.
          setSessionStorage(initialSession);
        } catch (e) {
          console.error("Failed to parse session storage", e);
        }
      }

      // 2. Fetch from DB
      try {
        const res = await fetch(`/api/snippets/${slug}`);
        if (!res.ok) throw new Error("Failed to fetch snippet");
        const snippet: CodeSnippet = await res.json();

        // 3. Merge Strategy
        // If session has content (user edits), prioritize it ONLY if it's different/newer?
        // For simplicity requested: "retrieve data from session storage (if it exists) and then load it into the editor, then it should fetch the code data from the database and merge them"
        // Interpretation:
        // - If session exists, we already loaded it above.
        // - If session is empty or we want to overwrite with DB data ONLY if session is "empty-ish"?
        // - Usually, if a user opens a link, they want to see the DB content.
        // - BUT if they were editing it, they want their edits.
        // - Let's assume: If session exists and has a snippet, keep it. If not, use DB.
        // - Actually, strict requirement: "retrieve data from session storage (if it exists) ... then fetch ... and merge"
        // - Let's use the DB data to fill in blanks (like ID) or if session is empty.

        setSessionStorage((prev) => {
          const newState = {
            ...prev,
            snippetID: snippet.id, // Always sync ID from DB logic
            // If prev (from session) has code, keep it. Else use DB.
            snippet: prev.snippet || snippet.code,
            language:
              (prev.language as SupportedLanguage) ||
              (snippet.language as SupportedLanguage),
          };

          // Update Session Storage with the merged result so it persists
          window.sessionStorage.setItem(
            `${SESSION_KEY}${slug}`,
            JSON.stringify(newState),
          );
          return newState;
        });
      } catch (error) {
        console.error("Error fetching snippet:", error);
      }
    };
    fetchSnippet();
  }, [slug]);

  const updateSession = (newState: typeof sessionStorage) => {
    setSessionStorage(newState);
    window.sessionStorage.setItem(
      `${SESSION_KEY}${slug}`,
      JSON.stringify(newState),
    );
  };

  const langOptions: { textContent: SupportedLanguage; value: string }[] = [];
  supportedLanguages.map((lang: SupportedLanguage) =>
    langOptions.push({ textContent: lang, value: lang.toLowerCase() }),
  );

  return (
    <main
      className={`${
        noteCodeStore?.theme === "light" ? "bg-white" : "bg-black"
      } max-w-[872px] shadow-xl rounded-xl w-full lg:mx-auto p-2 sm:p-4 flex flex-col gap-4`}
    >
      <Editor
        className="w-full"
        defaultLanguage={sessionStorage.language.toLowerCase()}
        height="60vh"
        theme={noteCodeStore?.theme}
        options={{
          padding: { top: 8, bottom: 8 },
          fontSize: 11,
          minimap: { enabled: false },
        }}
        defaultValue={htmlSnippet}
        value={sessionStorage.snippet}
        onChange={(value) =>
          updateSession({
            ...sessionStorage,
            snippet: value || "",
            snippetID: "",
          })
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
          <Select label={noteCodeStore?.theme.toUpperCase()}>
            {noteCodeStore?.themes.map((theme, idx) => (
              <Option
                key={idx}
                textContent={theme.toUpperCase()}
                value={theme}
                onClick={() =>
                  setNoteCodeStore((prev) => ({
                    ...prev,
                    theme: theme,
                  }))
                }
              />
            ))}
          </Select>
        </div>

        <div className="flex items-center gap-4">
          {sessionStorage.snippetID && (
            <button
              onClick={() => {
                navigator.clipboard.writeText(
                  `https://notecode.dev/${sessionStorage.snippetID}`,
                );
                notifyCopied();
              }}
              className="text-gray-200 font-medium text-btn-sm w-fit flex items-center gap-2 p-2 hover:border hover:cursor-pointer hover:bg-gray-100 rounded-xl transition-all duration-300"
            >
              <Image
                src="/assets/images/link.svg"
                width={24}
                height={24}
                alt="Link icon"
              />
              .../{sessionStorage.snippetID}
            </button>
          )}

          <button
            disabled={sessionStorage.snippetID.length > 0}
            onClick={async () => {}}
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
