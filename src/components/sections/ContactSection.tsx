"use client";

import React, { useEffect, useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { portfolioContent } from "@/data/content";
import { Float } from "@/components/motion/Float";
import {
  HeartDoodle,
  PaperPlaneDoodle,
  SquiggleDoodle,
  StarDoodle,
} from "@/components/sketchbook/Doodles";
import { PaperCard } from "@/components/sketchbook/PaperCard";
import { StickyNote } from "@/components/sketchbook/StickyNote";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const COOLDOWN_SECONDS = 30;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Contact section ("write me a letter"):
 * - Handwritten letter-style form with inline inputs, validation, honeypot, and 30s cooldown.
 * - Sends via EmailJS using NEXT_PUBLIC_EMAILJS_* env vars, with a mailto fallback on error.
 * - Plays a paper-plane fly-away animation on success.
 * - Displays stamp-style Email, GitHub, LinkedIn links and a "copy email" button.
 */
export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const { name: ownerName, email, githubUrl, linkedinUrl } =
    portfolioContent.profile;
  const { heading, subheading } = portfolioContent.contact;
  const firstName = ownerName.split(" ")[0] || ownerName;

  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState(""); // Hidden bot trap

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [copied, setCopied] = useState(false);

  // Tick down the 30-second anti-spam cooldown timer
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = window.setInterval(() => {
      setCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldown]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!senderName.trim()) {
      nextErrors.name = "please write your name.";
    }
    if (!EMAIL_REGEX.test(senderEmail.trim())) {
      nextErrors.email = "please enter a valid email address.";
    }
    const msgLen = message.trim().length;
    if (msgLen < 10) {
      nextErrors.message = `write at least 10 characters (${msgLen}/10).`;
    } else if (msgLen > 1000) {
      nextErrors.message = `keep your letter under 1000 characters (${msgLen}/1000).`;
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendError(null);

    // Silent no-op if a bot filled the hidden honeypot field
    if (honeypot.trim().length > 0) {
      setSentSuccess(true);
      return;
    }

    if (cooldown > 0 || isSending) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID?.trim();
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY?.trim();

    if (!serviceId || !templateId || !publicKey) {
      setSendError(
        "Email service keys aren't configured yet — you can send your letter directly with your email app below."
      );
      return;
    }

    setIsSending(true);
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: senderName.trim(),
          from_email: senderEmail.trim(),
          reply_to: senderEmail.trim(),
          to_name: ownerName,
          message: message.trim(),
        },
        { publicKey }
      );

      setSentSuccess(true);
      setSenderName("");
      setSenderEmail("");
      setMessage("");
      setErrors({});
      setCooldown(COOLDOWN_SECONDS);
    } catch {
      setSendError(
        "Could not deliver the letter right now. Try the direct email button below!"
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${email}?subject=${encodeURIComponent(
    `Hello ${firstName} — from your portfolio`
  )}&body=${encodeURIComponent(
    senderName || message
      ? `Hi ${firstName},\n\n${message}\n\n— ${senderName} (${senderEmail})`
      : `Hi ${firstName},`
  )}`;

  const msgCount = message.trim().length;

  return (
    <div className="space-y-8 py-2 sm:py-4">
      {/* Section Header */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block marker-highlight font-[family-name:var(--font-heading)] text-2xl font-bold text-[#c84b31]">
            page 08 · contact
          </span>
          <Float amplitude={4} duration={4.5} rotate={3}>
            <PaperPlaneDoodle className="h-6 w-7" color="#cdeac0" />
          </Float>
        </div>
        <h2 className="font-[family-name:var(--font-heading)] text-4xl font-bold text-[#24211d] sm:text-5xl">
          {heading}
        </h2>
        <SquiggleDoodle className="h-4 w-40" color="#2d5a88" />
        <p className="text-lg text-[#564f46]">{subheading}</p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.35fr_0.85fr] lg:items-start">
        {/* Left column: Lined handwritten letter form */}
        <PaperCard showTapeCorners tapeColor="mint" className="bg-[#fdf8ee]">
          {/* Postage stamp corner */}
          <div className="mb-4 flex items-center justify-between border-b-2 border-dashed border-[#7b7267]/40 pb-3">
            <span className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d]">
              dear {firstName},
            </span>
            <span className="rotate-3 rounded-sm border-2 border-dashed border-[#c84b31] bg-[#ffd9c2]/70 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[11px] font-bold uppercase tracking-wider text-[#c84b31]">
              air mail · LPU
            </span>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Hidden honeypot input for basic spam protection */}
            <div className="sr-only" aria-hidden="true">
              <label htmlFor="letter-website">Leave this blank</label>
              <input
                id="letter-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {/* Inline letter sentence fields */}
            <div className="space-y-4 text-lg leading-loose text-[#24211d] sm:text-xl">
              <div className="flex flex-wrap items-baseline gap-2">
                <label htmlFor="letter-name" className="shrink-0">
                  my name is
                </label>
                <input
                  id="letter-name"
                  name="name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => {
                    setSenderName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  placeholder="your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "err-name" : undefined}
                  className="min-w-[180px] flex-1 border-b-2 border-dashed border-[#24211d] bg-transparent px-2 py-0.5 text-[#2d5a88] placeholder:text-[#7b7267]/70 focus:border-solid focus:border-[#c84b31] focus:outline-none"
                />
                <span aria-hidden="true">,</span>
              </div>
              {errors.name && (
                <p
                  id="err-name"
                  role="alert"
                  className="text-sm font-medium text-[#c84b31]"
                >
                  ↳ {errors.name}
                </p>
              )}

              <div className="flex flex-wrap items-baseline gap-2">
                <label htmlFor="letter-email" className="shrink-0">
                  reach me at
                </label>
                <input
                  id="letter-email"
                  name="email"
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => {
                    setSenderEmail(e.target.value);
                    if (errors.email)
                      setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  placeholder="you@email.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "err-email" : undefined}
                  className="min-w-[200px] flex-1 border-b-2 border-dashed border-[#24211d] bg-transparent px-2 py-0.5 text-[#2d5a88] placeholder:text-[#7b7267]/70 focus:border-solid focus:border-[#c84b31] focus:outline-none"
                />
                <span aria-hidden="true">,</span>
              </div>
              {errors.email && (
                <p
                  id="err-email"
                  role="alert"
                  className="text-sm font-medium text-[#c84b31]"
                >
                  ↳ {errors.email}
                </p>
              )}

              <div className="space-y-2 pt-1">
                <div className="flex items-baseline justify-between gap-2">
                  <label htmlFor="letter-message">I want to say</label>
                  <span
                    className={`font-[family-name:var(--font-mono)] text-xs ${
                      msgCount > 1000 ? "font-bold text-[#c84b31]" : "text-[#7b7267]"
                    }`}
                  >
                    {msgCount} / 1000
                  </span>
                </div>
                <textarea
                  id="letter-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={1100}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message)
                      setErrors((p) => ({ ...p, message: undefined }));
                  }}
                  placeholder="Write your note, project idea, or say hello..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "err-message" : undefined}
                  className="w-full rounded-xl border-2 border-dashed border-[#24211d]/80 bg-[#f6ecd7]/45 p-3 text-base leading-relaxed text-[#24211d] placeholder:text-[#7b7267]/75 focus:border-solid focus:border-[#2d5a88] focus:outline-none sm:text-lg"
                />
                {errors.message && (
                  <p
                    id="err-message"
                    role="alert"
                    className="text-sm font-medium text-[#c84b31]"
                  >
                    ↳ {errors.message}
                  </p>
                )}
              </div>
            </div>

            {/* Submit button + flying paper plane animation */}
            <div className="relative flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="submit"
                disabled={isSending || cooldown > 0}
                className="sketch-border-soft sketch-shadow-sm inline-flex cursor-pointer items-center gap-2.5 bg-[#f4d35e] px-5 py-2 text-lg font-bold text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#fce181] disabled:cursor-not-allowed disabled:opacity-65"
              >
                <PaperPlaneDoodle className="h-5 w-6" color="#fdf8ee" />
                <span>
                  {isSending
                    ? "folding letter..."
                    : cooldown > 0
                      ? `wait ${cooldown}s`
                      : "send letter"}
                </span>
              </button>

              <AnimatePresence>
                {sentSuccess && !prefersReducedMotion && (
                  <motion.div
                    key="flying-plane"
                    aria-hidden="true"
                    initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }}
                    animate={{
                      opacity: [1, 1, 0],
                      x: [0, 75, 165],
                      y: [0, -35, -75],
                      rotate: [-8, -16, -24],
                      scale: [1, 1.08, 0.7],
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.05, ease: "easeOut" }}
                    className="pointer-events-none"
                  >
                    <PaperPlaneDoodle className="h-8 w-9" color="#cdeac0" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Success Banner */}
            <AnimatePresence>
              {sentSuccess && (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2.5 rounded-xl border-2 border-[#24211d] bg-[#cdeac0] px-4 py-3 text-base font-semibold text-[#24211d]"
                >
                  <HeartDoodle className="h-5 w-5 shrink-0" color="#f5b995" />
                  <span>letter sent, thank you!</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error Banner + Mailto Fallback */}
            {sendError && (
              <div
                role="alert"
                className="space-y-2.5 rounded-xl border-2 border-[#c84b31] bg-[#ffd9c2]/75 p-4 text-sm text-[#24211d]"
              >
                <p className="font-medium text-[#c84b31]">{sendError}</p>
                <a
                  href={mailtoHref}
                  className="sketch-border-soft inline-flex items-center gap-1.5 bg-[#fdf8ee] px-3 py-1.5 font-semibold text-[#24211d] hover:bg-[#f4d35e]"
                >
                  <span>open in email app</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </form>
        </PaperCard>

        {/* Right column: Stamp-style links + Copy Email + Sticky Note */}
        <div className="space-y-6">
          <PaperCard className="bg-[#fdf8ee]">
            <h3 className="mb-4 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#24211d]">
              find me elsewhere
            </h3>

            <div className="space-y-3">
              {/* Stamp-style social & email links */}
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 rounded-lg border-2 border-dashed border-[#24211d] bg-[#fff2a6]/65 px-3.5 py-2.5 text-base font-medium text-[#24211d] shadow-[2px_2px_0px_#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#fff2a6]"
              >
                <FaEnvelope aria-hidden="true" className="h-5 w-5 text-[#c84b31]" />
                <span className="truncate">{email}</span>
                <span aria-hidden="true" className="ml-auto text-sm">
                  ↗
                </span>
              </a>

              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border-2 border-dashed border-[#24211d] bg-[#e8e2f6]/65 px-3.5 py-2.5 text-base font-medium text-[#24211d] shadow-[2px_2px_0px_#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#e8e2f6]"
              >
                <FaGithub aria-hidden="true" className="h-5 w-5 text-[#24211d]" />
                <span>GitHub (@ankitkumaryadav548)</span>
                <span aria-hidden="true" className="ml-auto text-sm">
                  ↗
                </span>
              </a>

              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-lg border-2 border-dashed border-[#24211d] bg-[#a8dadc]/55 px-3.5 py-2.5 text-base font-medium text-[#24211d] shadow-[2px_2px_0px_#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#a8dadc]"
              >
                <FaLinkedin aria-hidden="true" className="h-5 w-5 text-[#2d5a88]" />
                <span>LinkedIn (@ankitkumaryadav02)</span>
                <span aria-hidden="true" className="ml-auto text-sm">
                  ↗
                </span>
              </a>
            </div>

            {/* Copy email + open in Gmail buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t-2 border-dashed border-[#7b7267]/40 pt-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="sketch-border-soft sketch-shadow-sm cursor-pointer bg-[#b8e0d2] px-4 py-1.5 text-sm font-semibold text-[#24211d] transition-transform hover:-translate-y-0.5"
              >
                copy email
              </button>

              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="sketch-border-soft sketch-shadow-sm inline-flex items-center gap-1.5 bg-[#fdf8ee] px-3.5 py-1.5 text-sm font-semibold text-[#24211d] transition-transform hover:-translate-y-0.5 hover:bg-[#fff2a6]"
              >
                <span>open in Gmail</span>
                <span aria-hidden="true">↗</span>
              </a>

              <AnimatePresence>
                {copied && (
                  <motion.span
                    role="status"
                    aria-live="polite"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 0.85, y: 4 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1 rounded-full border-2 border-[#24211d] bg-[#f4d35e] px-2.5 py-0.5 font-[family-name:var(--font-heading)] text-lg font-bold text-[#24211d]"
                  >
                    <StarDoodle className="h-4 w-4" color="#fdf8ee" />
                    copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </PaperCard>

          <StickyNote title="open to opportunities" color="peach" rotate={1.4}>
            <p className="text-base leading-relaxed">
              CSE undergrad at Lovely Professional University (2024–2028) —
              happy to chat about internships, hackathons, or building cool
              software together!
            </p>
          </StickyNote>
        </div>
      </div>
    </div>
  );
}
