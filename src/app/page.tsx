import fs from "node:fs";
import path from "node:path";
import { portfolioContent } from "@/data/content";
import { NotebookShell } from "@/components/layout/NotebookShell";

const PROFILE_CANDIDATES = [
  "profile.jpg",
  "profile.jpeg",
  "profile.png",
  "profile.webp",
  "Profile.jpg.png",
];

function resolveProfileImage(): {
  hasProfileImage: boolean;
  profileImageSrc: string;
} {
  const publicDir = path.join(process.cwd(), "public");
  const configured = portfolioContent.profile.image.replace(/^\/+/, "");

  // 1. Check the exact configured path in content.ts first
  if (configured && fs.existsSync(path.join(publicDir, configured))) {
    return { hasProfileImage: true, profileImageSrc: `/${configured}` };
  }

  // 2. Fallback: look for common profile.* filenames in public/ (case-insensitive)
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

function resolveTrainingImages(): Record<string, boolean> {
  const publicDir = path.join(process.cwd(), "public");
  const result: Record<string, boolean> = {};

  for (const item of portfolioContent.training.items) {
    if (!item.certificateImage) {
      result[item.id] = false;
      continue;
    }
    const rel = item.certificateImage.replace(/^\/+/, "");
    result[item.id] = rel.length > 0 && fs.existsSync(path.join(publicDir, rel));
  }

  return result;
}

function resolveCertificationImages(): Record<string, boolean> {
  const publicDir = path.join(process.cwd(), "public");
  const result: Record<string, boolean> = {};

  for (const cert of portfolioContent.certifications.items) {
    if (!cert.image) {
      result[cert.id] = false;
      continue;
    }
    const rel = cert.image.replace(/^\/+/, "");
    result[cert.id] = rel.length > 0 && fs.existsSync(path.join(publicDir, rel));
  }

  return result;
}

export default function HomePage() {
  const { hasProfileImage, profileImageSrc } = resolveProfileImage();
  const availableTrainingImages = resolveTrainingImages();
  const availableCertImages = resolveCertificationImages();

  return (
    <NotebookShell
      hasProfileImage={hasProfileImage}
      profileImageSrc={profileImageSrc}
      availableTrainingImages={availableTrainingImages}
      availableCertImages={availableCertImages}
    />
  );
}
