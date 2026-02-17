import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  try {
    const snippet = await prisma.codeSnippet.findUniqueOrThrow({
      where: { id },
    });
    return NextResponse.json(snippet);
  } catch (error: any) {
    if (error.code === "P2025") {
      return NextResponse.json({ error: "Snippet not found" }, { status: 404 });
    }
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
