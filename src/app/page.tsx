import { portfolioContent } from "@/data/content";
import { NotebookShell } from "@/components/layout/NotebookShell";
import {
  resolveProfileImage,
  resolveProjectMediaMap,
  resolvePublicImageMap,
} from "@/lib/publicAssets";

export default function HomePage() {
  const { hasProfileImage, profileImageSrc } = resolveProfileImage();
  const availableProjectMedia = resolveProjectMediaMap(
    portfolioContent.projects.items
  );
  const availableTrainingImages = resolvePublicImageMap(
    portfolioContent.training.items.map((item) => ({
      id: item.id,
      imagePath: item.certificateImage,
    }))
  );
  const availableCertImages = resolvePublicImageMap(
    portfolioContent.certifications.items.map((cert) => ({
      id: cert.id,
      imagePath: cert.image,
    }))
  );
  const availableAchievementImages = resolvePublicImageMap(
    portfolioContent.achievements.items.map((ach) => ({
      id: ach.id,
      imagePath: ach.image,
    }))
  );

  return (
    <NotebookShell
      hasProfileImage={hasProfileImage}
      profileImageSrc={profileImageSrc}
      availableProjectMedia={availableProjectMedia}
      availableTrainingImages={availableTrainingImages}
      availableCertImages={availableCertImages}
      availableAchievementImages={availableAchievementImages}
    />
  );
}
