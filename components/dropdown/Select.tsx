"use client";

import { SupportedLanguage } from "@/lib/supportedLanguages";
import { Theme } from "@monaco-editor/react";
import Image from "next/image";
import { Dispatch, ReactNode, SetStateAction, useState } from "react";

interface SelectProps {
  label: string;
  children?: ReactNode;
}

export default function Select({ label, children }: SelectProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-fit relative" role="">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="rounded-full w-fit text-btn-sm text-black bg-gray-100 py-2 px-4 hover:bg-gray-200 hover:text-white transition-all duration-300 flex gap-2"
      >
        {label}
        <Image
          src="/assets/images/down arrow.svg"
          width={16}
          height={16}
          alt="Down arrow"
          className={`${isOpen ? "rotate-180" : "-rotate-180"} transition-all duration-300`}
        />
      </button>
      {isOpen && (
        <ul className="absolute border border-gray-200 top-8 max-h-30 overflow-auto w-full rounded-lg flex flex-col divide-y divide-gray-200 text-black mt-2">
          {children}
        </ul>
      )}
    </div>
  );
}
