import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { portfolioContent } from "@/data/content";
import type { SkillCategory, SkillItem } from "@/types/portfolio";
import {
  resolveProfileImage,
  resolveProjectMediaMap,
} from "@/lib/publicAssets";
import { PAPER_BLUR_DATA_URL } from "@/lib/blurPlaceholder";
import { getResumeDownloadUrl, hasValidUrl } from "@/lib/urls";
import { SkillIcon } from "@/components/sketchbook/SkillIcon";
import { CopyEmailButton } from "@/components/recruiter/CopyEmailButton";
import { RecruiterBuildNoteTrigger } from "@/components/recruiter/RecruiterBuildNoteTrigger";

export const metadata: Metadata = {
  title: `${portfolioContent.profile.name} – ${portfolioContent.profile.targetRole}`,
  description: `${portfolioContent.profile.targetRole} and CSE student at Lovely Professional University (2024–2028). View skills, full-stack projects, DSA training, certifications, and contact info.`,
  openGraph: {
    title: `${portfolioContent.profile.name} – ${portfolioContent.profile.targetRole}`,
    description: `${portfolioContent.profile.targetRole} · ${portfolioContent.profile.college}. Projects, skills, DSA training, certifications, and resume.`,
    type: "profile",
    url: "/recruiter",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioContent.profile.name} – ${portfolioContent.profile.targetRole}`,
    description: `${portfolioContent.profile.targetRole} · ${portfolioContent.profile.college}.`,
  },
};

const SKILL_CATEGORY_ORDER: SkillCategory[] = [
  "Languages",
  "UI & Frameworks",
  "Backend",
  "Database",
  "Tools",
  "Core CS",
];

/**
 * Recruiter Mode (/recruiter):
 * Lightweight, plain, single-page portfolio built directly from src/data/content.ts.
 * Intentionally avoids page-turn animations, floating doodles, mascot, and audio
 * so recruiters get fast load times, clear typography, and clean print-to-PDF output.
 */
export default function RecruiterPage() {
  const {
    profile,
    about,
    projects,
    training,
    skills,
    certifications,
    achievements,
    buildNote,
  } = portfolioContent;
  const { hasProfileImage, profileImageSrc } = resolveProfileImage();
  const availableProjectMedia = resolveProjectMediaMap(projects.items);

  // Group skills by category and drop empty categories automatically
  const skillGroups = SKILL_CATEGORY_ORDER.map((category) => ({
    category,
    items: skills.items.filter((item) => item.category === category),
  })).filter((group) => group.items.length > 0);

  const sortedCertifications = [...certifications.items].sort(
    (a, b) => Number(b.year) - Number(a.year)
  );
  const sortedAchievements = [...achievements.items].sort(
    (a, b) => Number(b.year) - Number(a.year)
  );

  const hasSummary = Boolean(about.story?.trim());
  const hasSkills = skillGroups.length > 0;
  const hasProjects = projects.items.length > 0;
  const hasTraining = training.items.length > 0;
  const hasCertsOrAchievements =
    sortedCertifications.length > 0 || sortedAchievements.length > 0;
  const hasContact =
    hasValidUrl(profile.email) ||
    hasValidUrl(profile.linkedinUrl) ||
    hasValidUrl(profile.githubUrl);

  const navAnchors = [
    hasSkills ? { href: "#skills", label: "Skills" } : null,
    hasProjects ? { href: "#projects", label: "Projects" } : null,
    hasTraining ? { href: "#training", label: "Training" } : null,
    hasCertsOrAchievements
      ? { href: "#certifications", label: "Certifications" }
      : null,
    hasContact ? { href: "#contact", label: "Contact" } : null,
  ].filter((item): item is { href: string; label: string } => item !== null);

  const resumeDownloadUrl = hasValidUrl(profile.resumePath)
    ? getResumeDownloadUrl(profile.resumePath)
    : null;

  return (
    <div className="min-h-screen bg-[#e9dfc9]/65 text-[#24211d] font-sans print:bg-white print:text-black">
      {/* Skip link for keyboard and screen-reader users */}
      <a
        href="#recruiter-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:border-2 focus:border-[#24211d] focus:bg-[#f4d35e] focus:px-3 focus:py-1.5 focus:text-sm focus:font-semibold focus:text-[#24211d] print:hidden"
      >
        Skip to main content
      </a>

      {/* Sticky mini navigation header (hidden when printing) */}
      <header className="sticky top-0 z-20 border-b border-[#24211d]/15 bg-[#fdf8ee]/95 backdrop-blur-sm print:hidden">
        <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#24211d]/30 bg-[#f6ecd7] px-2.5 py-1 text-xs font-semibold text-[#24211d] transition-colors hover:bg-[#f4d35e]/70 sm:text-sm"
          >
            <span aria-hidden="true">←</span>
            <span>back to the sketchbook</span>
          </Link>

          <nav aria-label="Recruiter page sections" className="flex flex-wrap gap-1.5 sm:gap-3">
            {navAnchors.map((anchor) => (
              <a
                key={anchor.href}
                href={anchor.href}
                className="rounded px-2 py-1 text-xs font-medium text-[#564f46] transition-colors hover:bg-[#f6ecd7] hover:text-[#24211d] sm:text-sm"
              >
                {anchor.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main
        id="recruiter-main"
        className="mx-auto max-w-[900px] px-4 py-6 sm:px-6 sm:py-8 print:max-w-none print:p-0"
      >
        <article className="rounded-2xl border border-[#24211d]/20 bg-[#fdf8ee] p-6 shadow-sm sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
          {/* 1. Header */}
          <section
            aria-label="Profile header"
            className="flex flex-col-reverse gap-5 border-b border-[#24211d]/15 pb-6 sm:flex-row sm:items-center sm:justify-between print:border-black/25 print:pb-4"
          >
            <div className="space-y-2">
              <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold tracking-tight text-[#24211d] sm:text-5xl print:text-black">
                {profile.name}
              </h1>
              <p className="text-lg font-semibold text-[#2d5a88] print:text-black">
                {profile.targetRole}
              </p>
              <p className="text-sm text-[#564f46] sm:text-base print:text-black">
                CSE student at Lovely Professional University (2024–2028)
              </p>

              {/* Print-only plain-text contact details */}
              {hasContact && (
                <p className="hidden text-xs text-black print:block">
                  {[
                    hasValidUrl(profile.email) ? profile.email : null,
                    hasValidUrl(profile.githubUrl) ? profile.githubUrl : null,
                    hasValidUrl(profile.linkedinUrl) ? profile.linkedinUrl : null,
                  ]
                    .filter(Boolean)
                    .join("  ·  ")}
                </p>
              )}

              {/* Action buttons (hidden when printing) */}
              <div className="flex flex-wrap gap-2.5 pt-2 print:hidden">
                {resumeDownloadUrl && (
                  <a
                    href={resumeDownloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#24211d] bg-[#f4d35e] px-3.5 py-1.5 text-sm font-semibold text-[#24211d] transition-colors hover:bg-[#fce181]"
                  >
                    Download Resume
                  </a>
                )}
                {hasValidUrl(profile.githubUrl) && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#24211d]/30 bg-white px-3.5 py-1.5 text-sm font-medium text-[#24211d] transition-colors hover:bg-[#f6ecd7]"
                  >
                    GitHub
                  </a>
                )}
                {hasValidUrl(profile.linkedinUrl) && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#24211d]/30 bg-white px-3.5 py-1.5 text-sm font-medium text-[#24211d] transition-colors hover:bg-[#f6ecd7]"
                  >
                    LinkedIn
                  </a>
                )}
                {hasValidUrl(profile.email) && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#24211d]/30 bg-white px-3.5 py-1.5 text-sm font-medium text-[#24211d] transition-colors hover:bg-[#f6ecd7]"
                  >
                    Email
                  </a>
                )}
              </div>
            </div>

            {hasProfileImage && (
              <div className="shrink-0">
                <Image
                  src={profileImageSrc}
                  alt={profile.alt}
                  width={128}
                  height={128}
                  priority
                  className="h-28 w-28 rounded-full border border-[#24211d]/25 object-cover sm:h-32 sm:w-32 print:border-black/30"
                />
              </div>
            )}
          </section>

          <div className="mt-6 space-y-8 print:mt-4 print:space-y-5">
            {/* 2. Summary */}
            {hasSummary && (
              <section aria-labelledby="recruiter-summary-heading">
                <h2
                  id="recruiter-summary-heading"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] print:text-2xl print:text-black"
                >
                  Summary
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#24211d]/90 print:text-sm print:text-black">
                  {about.story}
                </p>
              </section>
            )}

            {/* 3. Skills */}
            {hasSkills && (
              <section id="skills" aria-labelledby="recruiter-skills-heading" className="scroll-mt-16">
                <h2
                  id="recruiter-skills-heading"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] print:text-2xl print:text-black"
                >
                  Skills
                </h2>
                <div className="mt-3 space-y-3 print:mt-2 print:space-y-2">
                  {skillGroups.map((group) => (
                    <div
                      key={group.category}
                      className="recruiter-card flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-4"
                    >
                      <h3 className="w-36 shrink-0 text-xs font-bold uppercase tracking-wider text-[#564f46] print:text-black">
                        {group.category}
                      </h3>
                      <ul className="flex flex-wrap gap-2">
                        {group.items.map((skill: SkillItem) => (
                          <li
                            key={skill.name}
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#24211d]/20 bg-white px-2.5 py-1 text-sm font-medium text-[#24211d] print:border-black/25 print:bg-white print:px-2 print:py-0.5 print:text-xs print:text-black"
                          >
                            <SkillIcon
                              icon={skill.icon}
                              name={skill.name}
                              className="h-5 w-5 print:hidden"
                            />
                            <span>{skill.name}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 4. Projects */}
            {hasProjects && (
              <section id="projects" aria-labelledby="recruiter-projects-heading" className="scroll-mt-16">
                <h2
                  id="recruiter-projects-heading"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] print:text-2xl print:text-black"
                >
                  Projects
                </h2>
                <div className="mt-3 space-y-4 print:mt-2 print:space-y-3">
                  {projects.items.map((project) => {
                    const hasLive = hasValidUrl(project.liveUrl);
                    const hasGithub = hasValidUrl(project.githubUrl);
                    const validScreenshots = (project.screenshots ?? []).filter(
                      (shot) => Boolean(availableProjectMedia[shot.src])
                    );
                    const firstScreenshot = validScreenshots[0] ?? null;
                    const extraScreenshots = validScreenshots.slice(1);

                    return (
                      <article
                        key={project.id}
                        className="recruiter-card rounded-xl border border-[#24211d]/20 bg-white/85 p-4 sm:p-5 print:border-black/25 print:bg-white print:p-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex min-w-0 flex-1 items-start gap-3.5">
                            {/* Small thumbnail of first screenshot only (skipped if missing) */}
                            {firstScreenshot && (
                              <div className="shrink-0 overflow-hidden rounded-lg border border-[#24211d]/20 bg-[#f6ecd7] print:hidden">
                                <Image
                                  src={firstScreenshot.src}
                                  alt={firstScreenshot.alt}
                                  width={160}
                                  height={100}
                                  loading="lazy"
                                  placeholder="blur"
                                  blurDataURL={PAPER_BLUR_DATA_URL}
                                  className="h-16 w-24 object-cover sm:h-20 sm:w-32"
                                />
                              </div>
                            )}

                            <div className="min-w-0 flex-1 space-y-1">
                              <h3 className="text-lg font-bold text-[#24211d] print:text-base print:text-black">
                                <span className="mr-2 font-[family-name:var(--font-mono)] text-xs font-semibold text-[#564f46] print:text-black">
                                  {project.number}
                                </span>
                                {project.title}
                              </h3>
                              <p className="text-sm leading-relaxed text-[#564f46] sm:text-base print:text-xs print:text-black">
                                {project.summary}
                              </p>
                            </div>
                          </div>

                          {(hasLive || hasGithub) && (
                            <div className="flex flex-wrap gap-2 print:hidden">
                              {hasLive && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="rounded-md border border-[#24211d] bg-[#cdeac0] px-2.5 py-1 text-xs font-semibold text-[#24211d] transition-colors hover:bg-[#b8e0d2]"
                                >
                                  Live Demo ↗
                                </a>
                              )}
                              {hasGithub && (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="rounded-md border border-[#24211d]/30 bg-[#f6ecd7] px-2.5 py-1 text-xs font-semibold text-[#24211d] transition-colors hover:bg-[#f4d35e]/70"
                                >
                                  GitHub ↗
                                </a>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Tech stack tags */}
                        {project.stack.length > 0 && (
                          <ul
                            aria-label={`${project.title} technologies`}
                            className="mt-3 flex flex-wrap gap-1.5 print:mt-2"
                          >
                            {project.stack.map((tech) => (
                              <li
                                key={tech}
                                className="rounded bg-[#f6ecd7] px-2 py-0.5 font-[family-name:var(--font-mono)] text-xs text-[#24211d] print:border print:border-black/20 print:bg-white print:text-black"
                              >
                                {tech}
                              </li>
                            ))}
                          </ul>
                        )}

                        {/* Native HTML <details> expander for "what I built" bullets + extra screenshots */}
                        {(project.built.length > 0 || extraScreenshots.length > 0) && (
                          <details className="mt-3 border-t border-dashed border-[#24211d]/15 pt-2.5 print:mt-2 print:border-black/20">
                            <summary className="cursor-pointer select-none text-sm font-semibold text-[#2d5a88] hover:text-[#c84b31] print:hidden">
                              details
                            </summary>
                            {project.built.length > 0 && (
                              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#24211d]/90 print:mt-1 print:text-xs print:text-black">
                                {project.built.map((point) => (
                                  <li key={point}>{point}</li>
                                ))}
                              </ul>
                            )}
                            {extraScreenshots.length > 0 && (
                              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 print:hidden">
                                {extraScreenshots.map((shot) => (
                                  <figure
                                    key={shot.src}
                                    className="overflow-hidden rounded-lg border border-[#24211d]/20 bg-[#fdf8ee] p-1.5"
                                  >
                                    <Image
                                      src={shot.src}
                                      alt={shot.alt}
                                      width={320}
                                      height={200}
                                      loading="lazy"
                                      placeholder="blur"
                                      blurDataURL={PAPER_BLUR_DATA_URL}
                                      className="aspect-[16/10] w-full rounded object-cover"
                                    />
                                    {shot.caption && (
                                      <figcaption className="mt-1 text-center text-xs text-[#564f46]">
                                        {shot.caption}
                                      </figcaption>
                                    )}
                                  </figure>
                                ))}
                              </div>
                            )}
                          </details>
                        )}
                      </article>
                    );
                  })}
                </div>
              </section>
            )}

            {/* 5. Training */}
            {hasTraining && (
              <section id="training" aria-labelledby="recruiter-training-heading" className="scroll-mt-16">
                <h2
                  id="recruiter-training-heading"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] print:text-2xl print:text-black"
                >
                  Training
                </h2>
                <div className="mt-3 space-y-4 print:mt-2">
                  {training.items.map((item) => (
                    <article
                      key={item.id}
                      className="recruiter-card rounded-xl border border-[#24211d]/20 bg-white/85 p-4 sm:p-5 print:border-black/25 print:bg-white print:p-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h3 className="text-base font-bold text-[#24211d] sm:text-lg print:text-black">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#564f46] print:text-xs print:text-black">
                            {item.provider}
                            {item.mode ? ` · ${item.mode}` : ""}
                            {item.period ? ` · ${item.period}` : ""}
                          </p>
                        </div>

                        {hasValidUrl(item.certificateUrl) && (
                          <a
                            href={item.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="print:hidden rounded-md border border-[#24211d]/30 bg-[#f6ecd7] px-2.5 py-1 text-xs font-semibold text-[#24211d] transition-colors hover:bg-[#f4d35e]/70"
                          >
                            Certificate ↗
                          </a>
                        )}
                      </div>

                      {item.bullets.length > 0 && (
                        <ul className="mt-2.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#24211d]/90 print:text-xs print:text-black">
                          {item.bullets.map((bullet) => (
                            <li key={bullet.text}>{bullet.text}</li>
                          ))}
                        </ul>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* 6. Certifications and Achievements */}
            {hasCertsOrAchievements && (
              <section
                id="certifications"
                aria-labelledby="recruiter-certs-heading"
                className="scroll-mt-16"
              >
                <h2
                  id="recruiter-certs-heading"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d] print:text-2xl print:text-black"
                >
                  Certifications &amp; Achievements
                </h2>

                <div className="mt-3 space-y-5 print:mt-2 print:space-y-3">
                  {sortedCertifications.length > 0 && (
                    <ul className="divide-y divide-[#24211d]/10 rounded-xl border border-[#24211d]/20 bg-white/85 px-4 print:divide-black/15 print:border-black/25 print:bg-white">
                      {sortedCertifications.map((cert) => (
                        <li
                          key={cert.id}
                          className="recruiter-card flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm print:py-1.5 print:text-xs"
                        >
                          <div>
                            <span className="font-semibold text-[#24211d] print:text-black">
                              {cert.name}
                            </span>
                            <span className="text-[#564f46] print:text-black">
                              {" "}
                              — {cert.issuer} ({cert.year})
                            </span>
                          </div>
                          {hasValidUrl(cert.credentialUrl) && (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="print:hidden text-xs font-semibold text-[#2d5a88] underline underline-offset-2 hover:text-[#c84b31]"
                            >
                              Verify ↗
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}

                  {sortedAchievements.length > 0 && (
                    <div className="space-y-2.5 print:space-y-1.5">
                      {sortedAchievements.map((ach) => {
                        const validLinks = [
                          ...(ach.links ?? []).filter((l) => hasValidUrl(l.url)),
                          ...(hasValidUrl(ach.proofUrl)
                            ? [{ label: "Certificate", url: ach.proofUrl }]
                            : []),
                          ...(hasValidUrl(ach.githubUrl)
                            ? [{ label: "GitHub", url: ach.githubUrl }]
                            : []),
                        ];

                        return (
                          <article
                            key={ach.id}
                            className="recruiter-card rounded-xl border border-[#24211d]/20 bg-white/85 p-3.5 sm:p-4 print:border-black/25 print:bg-white print:p-2.5"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <h3 className="text-sm font-bold text-[#24211d] sm:text-base print:text-black">
                                {ach.title}
                              </h3>
                              <span className="font-[family-name:var(--font-mono)] text-xs text-[#564f46] print:text-black">
                                {ach.year}
                              </span>
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-[#564f46] print:text-xs print:text-black">
                              {ach.description}
                            </p>
                            {validLinks.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-3 print:hidden">
                                {validLinks.map((link) => (
                                  <a
                                    key={`${ach.id}-${link.label}`}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-xs font-semibold text-[#2d5a88] underline underline-offset-2 hover:text-[#c84b31]"
                                  >
                                    {link.label} ↗
                                  </a>
                                ))}
                              </div>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* 7. Contact */}
            {hasContact && (
              <section
                id="contact"
                aria-labelledby="recruiter-contact-heading"
                className="scroll-mt-16 border-t border-[#24211d]/15 pt-6 print:hidden"
              >
                <h2
                  id="recruiter-contact-heading"
                  className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d]"
                >
                  Contact
                </h2>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                  {hasValidUrl(profile.email) && (
                    <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-[#24211d]/20 bg-white px-3 py-1.5">
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-medium text-[#24211d] underline decoration-dashed underline-offset-4 hover:text-[#c84b31]"
                      >
                        {profile.email}
                      </a>
                      <CopyEmailButton email={profile.email} />
                    </div>
                  )}
                  {hasValidUrl(profile.linkedinUrl) && (
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#24211d]/20 bg-white px-3 py-1.5 font-medium text-[#2d5a88] hover:bg-[#f6ecd7] hover:text-[#24211d]"
                    >
                      LinkedIn ↗
                    </a>
                  )}
                  {hasValidUrl(profile.githubUrl) && (
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#24211d]/20 bg-white px-3 py-1.5 font-medium text-[#2d5a88] hover:bg-[#f6ecd7] hover:text-[#24211d]"
                    >
                      GitHub ↗
                    </a>
                  )}
                </div>
              </section>
            )}
          </div>
        </article>

        {/* Footer with link back to sketchbook */}
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-3 px-1 text-sm text-[#564f46] print:hidden">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              {profile.name} · {profile.targetRole}
            </span>
            <span aria-hidden="true">·</span>
            <RecruiterBuildNoteTrigger label={buildNote.triggerLabel} />
          </div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#24211d]/30 bg-[#fdf8ee] px-3 py-1 font-semibold text-[#24211d] transition-colors hover:bg-[#f4d35e]/70"
          >
            <span aria-hidden="true">←</span>
            <span>back to the sketchbook</span>
          </Link>
        </footer>
      </main>
    </div>
  );
}
