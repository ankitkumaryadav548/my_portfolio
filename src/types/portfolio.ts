export type SectionId =
  | "home"
  | "about"
  | "projects"
  | "training"
  | "skills"
  | "certifications"
  | "resume"
  | "contact";

export type MascotType = "panda" | "robot" | "dog";

export type DoodleKind =
  | "star"
  | "heart"
  | "arrow"
  | "squiggle"
  | "paperclip"
  | "codeBracket"
  | "paperPlane"
  | "compass"
  | "bubble"
  | "trophyStar";

export interface NavTab {
  id: SectionId;
  label: string;
  tabColor: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  stack: string[];
  problem: string;
  built: string[];
  coolDetail: string;
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  screenshots?: ProjectScreenshot[];
  demo?: string;
}

export interface TrainingBullet {
  text: string;
  projectId?: string;
}

export interface TrainingItem {
  id: string;
  title: string;
  provider: string;
  mode?: string;
  period: string;
  certificateUrl?: string;
  certificateImage?: string;
  bullets: TrainingBullet[];
  tags: string[];
}

export type SkillCategory =
  | "Languages"
  | "UI & Frameworks"
  | "Backend"
  | "Database"
  | "Tools"
  | "Core CS";

export interface SkillItem {
  name: string;
  category: SkillCategory;
  icon?: string; // Icon key mapped in src/components/sketchbook/SkillIcon.tsx
  usedIn: string[]; // Project titles or IDs matching projects.items
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
  image?: string;
  skills?: string[];
  trainingId?: string;
  badgeColor?: string;
}

export type AchievementType =
  | "hackathon"
  | "contest"
  | "coding-profile"
  | "academic"
  | "leadership"
  | "other";

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  year: string;
  type: AchievementType;
  proofUrl?: string;
  githubUrl?: string;
  links?: { label: string; url: string }[];
  image?: string;
}

export interface PortfolioContent {
  seo: {
    title: string;
    description: string;
    siteUrl: string;
  };
  profile: {
    name: string;
    tagline: string;
    college: string;
    targetRole: string;
    homeHint: string;
    image: string;
    alt: string;
    caption: string;
    sketchEffect: boolean;
    email: string;
    githubUrl: string;
    linkedinUrl: string;
    resumePath: string;
  };
  mascot: {
    variant: MascotType;
    name: string;
    phrases: string[];
    pokePhrases: string[];
  };
  loader: {
    subtitle: string;
    counters: {
      label: string;
      target: number;
      unit?: string;
      color: string;
    }[];
  };
  navigation: NavTab[];
  sectionDoodles: Record<SectionId, DoodleKind[]>;
  about: {
    heading: string;
    story: string;
    likesTitle: string;
    likes: string[];
    stackSummary: string;
    nowTitle: string;
    nowNote: string;
  };
  projects: {
    heading: string;
    subheading: string;
    items: ProjectItem[];
  };
  training: {
    heading: string;
    subheading: string;
    items: TrainingItem[];
  };
  skills: {
    heading: string;
    subheading: string;
    items: SkillItem[];
  };
  certifications: {
    heading: string;
    subheading: string;
    items: CertificationItem[];
  };
  achievements: {
    heading: string;
    items: AchievementItem[];
  };
  resume: {
    heading: string;
    subheading: string;
    previewSummary: string[];
  };
  contact: {
    heading: string;
    subheading: string;
    emailProvider: "resend" | "emailjs";
  };
  buildNote: {
    triggerLabel: string;
    title: string;
    stackTags: string[];
    stackNotes: string[];
    keyDecisions: string[];
    accessibilityAndPerformance: string[];
    challengeSolved: string[];
    links: { label: string; url: string }[];
  };
}
