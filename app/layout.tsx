import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import React from "react";
import Image from "next/image";
import { Toaster } from "react-hot-toast";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Coding Sharing | devChallenges.io",
  description: "Note Sharing App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`h-screen w-screen overflow-x-clip ${outfit.className} antialiased flex flex-col items-center font-medium px-2.5 pt-8 pb-20 gap-4`}
      >
        <header>
          <Image
            src="/assets/images/logo.svg"
            alt="NoteCode Logo"
            width={111}
            height={20}
          />
        </header>
        <h1 className="text-center text-heading-lg">
          <span className="text-heading-sm">Create & share</span> <br /> your
          code easily
        </h1>
        {children}
        <div className="author-info">
          Coded by <a href="https://darius-daniel.vercel.app">Darius Daniel</a>{" "}
          | Challenge by
          <a href="https://www.devchallenges.io?ref=challenge" target="_blank">
            devChallenges.io
          </a>
          .
        </div>
        <Toaster position="bottom-center" />
      </body>
    </html>
  );
}
