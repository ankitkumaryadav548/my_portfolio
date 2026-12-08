import fs from "node:fs";
import path from "node:path";
import { portfolioContent } from "@/data/content";
import type { ProjectItem } from "@/types/portfolio";

const PROFILE_CANDIDATES = [
  "profile.jpg",
  "profile.jpeg",
  "profile.png",
  "profile.webp",
  "Profile.jpg.png",
];

/**
 * Resolves the profile photo from /public on the server so both the sketchbook
 * Home page and /recruiter check existence without duplicating logic.
 */
export function resolveProfileImage(): {
  hasProfileImage: boolean;
  profileImageSrc: string;
} {
  const publicDir = path.join(process.cwd(), "public");
  const configured = portfolioContent.profile.image.replace(/^\/+/, "");

  if (configured && fs.existsSync(path.join(publicDir, configured))) {
    return { hasProfileImage: true, profileImageSrc: `/${configured}` };
  }

  if (fs.existsSync(publicDir)) {
    const files = fs.readdirSync(publicDir);
    const match = files.find((file) =>
      PROFILE_CANDIDATES.some(
        (candidate) => candidate.toLowerCase() === file.toLowerCase()
      )
    );
    if (match) {
      return { hasProfileImage: true, profileImageSrc: `/${match}` };
    }
  }

  return {
    hasProfileImage: false,
    profileImageSrc: portfolioContent.profile.image,
  };
}

/**
 * Checks which local asset paths in /public exist on disk.
 */
export function resolvePublicImageMap(
  entries: { id: string; imagePath?: string }[]
): Record<string, boolean> {
  const publicDir = path.join(process.cwd(), "public");
  const result: Record<string, boolean> = {};

  for (const entry of entries) {
    if (!entry.imagePath) {
      result[entry.id] = false;
      continue;
    }
    const rel = entry.imagePath.replace(/^\/+/, "");
    result[entry.id] = rel.length > 0 && fs.existsSync(path.join(publicDir, rel));
  }

  return result;
}

/**
 * Checks every configured project screenshot and optional demo (.gif / .mp4)
 * against /public on disk so missing files are skipped cleanly with zero 404s.
 */
export function resolveProjectMediaMap(
  projects: ProjectItem[]
): Record<string, boolean> {
  const publicDir = path.join(process.cwd(), "public");
  const result: Record<string, boolean> = {};

  const checkPath = (assetPath?: string) => {
    if (!assetPath) return;
    const trimmed = assetPath.trim();
    if (!trimmed) return;
    if (/^https?:\/\//i.test(trimmed)) {
      result[trimmed] = true;
      return;
    }
    const rel = trimmed.replace(/^\/+/, "");
    result[trimmed] = rel.length > 0 && fs.existsSync(path.join(publicDir, rel));
  };

  for (const project of projects) {
    for (const shot of project.screenshots ?? []) {
      checkPath(shot.src);
    }
    checkPath(project.demo);
  }

  return result;
}
