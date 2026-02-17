"use server";

import { redirect } from "next/navigation";
import { prisma } from "../prisma";

export default async function saveCodeSnippet(snippet: {
  id?: string;
  language: string;
  code: string;
}) {
  const newSnippet = await prisma.codeSnippet.create({ data: snippet });

  return redirect(`/${newSnippet.id}`);
}
