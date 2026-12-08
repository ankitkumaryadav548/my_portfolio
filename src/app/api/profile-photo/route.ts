import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

/**
 * Local-development helper endpoint to save a cropped/resized profile photo
 * directly into /public/Profile.jpg.png so edits made on Home persist in the repo.
 * Disabled in production builds for safety.
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Saving to /public is only enabled in local development." },
      { status: 403 }
    );
  }

  try {
    const body = (await request.json()) as { dataUrl?: string };
    const dataUrl = body?.dataUrl;

    if (!dataUrl || !dataUrl.startsWith("data:image/")) {
      return NextResponse.json(
        { error: "Invalid image data." },
        { status: 400 }
      );
    }

    const base64Part = dataUrl.split(",")[1];
    if (!base64Part) {
      return NextResponse.json(
        { error: "Malformed image payload." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(base64Part, "base64");
    // Limit file size to 4MB
    if (buffer.byteLength > 4 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Image is too large (max 4MB)." },
        { status: 413 }
      );
    }

    const targetPath = path.join(process.cwd(), "public", "Profile.jpg.png");
    await fs.writeFile(targetPath, buffer);

    return NextResponse.json({ ok: true, path: "/Profile.jpg.png" });
  } catch {
    return NextResponse.json(
      { error: "Failed to save image." },
      { status: 500 }
    );
  }
}
