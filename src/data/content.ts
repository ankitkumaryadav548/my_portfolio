import type { PortfolioContent } from "@/types/portfolio";

/**
 * CENTRALIZED PORTFOLIO CONTENT
 * ---------------------------------------------------------------------------
 * Edit this single file to update all copy, links, projects, training,
 * skills, certifications, and mascot lines across the entire website.
 */
export const portfolioContent: PortfolioContent = {
  seo: {
    title: "Ankit Kumar Yadav — CSE Student at LPU | Full-Stack Developer",
    description:
      "Hand-drawn sketchbook portfolio of Ankit Kumar Yadav, a CSE student at LPU (Lovely Professional University, 2024–2028) and aspiring Full-Stack Developer. Explore projects, DSA training, skills, certifications, and resume.",
    siteUrl: "https://ankit-portfolio-dev90.vercel.app/",
  },

  profile: {
    name: "Ankit Kumar Yadav",
    tagline: "sketching ideas into fast, cozy web apps.",
    college: "Lovely Professional University · CSE · 2024–2028",
    targetRole: "Full-Stack Developer",
    homeHint: "flip a tab above (or tap around) to start exploring",
    image: "/Profile.jpg.png",
    alt: "Ankit Kumar Yadav",
    caption: "fueled by chai, sketches & late-night builds",
    sketchEffect: true, // Set to false to always show normal color photo
    email: "ankityadavbrand95@gmail.com", // Replace with your Gmail address
    githubUrl: "https://github.com/ankitkumaryadav548",
    linkedinUrl: "https://www.linkedin.com/in/ankitkumaryadav02/",
    resumePath:
      "https://drive.google.com/file/d/1BGk2FJjYTMh7tflkwVALxKihHv7-G-fa/view",
  },

  mascot: {
    variant: "robot", // Options: "panda" | "robot" | "dog"
    name: "Bolty",
    phrases: [
      "hi! welcome to the sketchbook!",
      "back to work... or more coffee?",
      "beep boop! check out the projects tab!",
      "every bug is just a spicy feature.",
    ],
    pokePhrases: [
      "hey! that tickles my circuits!",
      "boop! +1 morale!",
      "*happy servo purr*",
      "careful, my ink is still wet!",
    ],
  },

  loader: {
    subtitle: "sharpening pencils & opening the sketchbook...",
    counters: [
      { label: "bugs squashed", target: 42, color: "#c84b31" },
      { label: "features doodled", target: 19, color: "#2d5a88" },
      { label: "coffees brewed", target: 108, unit: "cups", color: "#3c6e47" },
    ],
  },

  navigation: [
    { id: "home", label: "home", tabColor: "#f4d35e" },
    { id: "about", label: "about", tabColor: "#f5b995" },
    { id: "projects", label: "projects", tabColor: "#b8e0d2" },
    { id: "training", label: "training", tabColor: "#d6cdea" },
    { id: "skills", label: "skills", tabColor: "#a8dadc" },
    { id: "certifications", label: "certifications", tabColor: "#fce181" },
    { id: "resume", label: "resume", tabColor: "#f7cad0" },
    { id: "contact", label: "contact", tabColor: "#cdeac0" },
  ],

  // Different drifting background doodle sets per section
  sectionDoodles: {
    home: ["star", "heart", "squiggle", "arrow", "paperclip"],
    about: ["heart", "star", "squiggle", "paperclip"],
    projects: ["codeBracket", "star", "arrow", "squiggle"],
    training: ["compass", "star", "paperclip", "arrow"],
    skills: ["bubble", "star", "squiggle", "heart"],
    certifications: ["trophyStar", "star", "paperclip", "squiggle"],
    resume: ["paperclip", "arrow", "squiggle", "star"],
    contact: ["paperPlane", "heart", "squiggle", "star"],
  },

  about: {
    heading: "a brain dump",
    story:
      "Hi, I'm Ankit, a CSE student at Lovely Professional University (2024–2028). I like turning real problems into working products. So far I've built a smart city platform, a campus support app for international students, a hostel roommate matcher, and a community issue tracker. I learn best by building, breaking things, and fixing them at 2 a.m. with a cup of chai. I'm looking for internship and placement opportunities where I can keep building and learning from a real team.",
    likesTitle: "things I like",
    likes: [
      "late-night chai & lo-fi study playlists",
      "clean TypeScript & playful micro-interactions",
      "doodling UI layouts before writing a single line of code",
      "shipping side projects & learning how systems tick under the hood",
    ],
    stackSummary:
      "TypeScript · React · Next.js · Tailwind CSS · Node.js · PostgreSQL · Framer Motion",
    nowTitle: "what I'm doing now",
    nowNote:
      "Preparing for placements, solving DSA problems, polishing my projects, and looking for a full-stack developer internship where I can build real products.",
  },

  projects: {
    heading: "things I've built",
    subheading: "click any notebook card to flip open the full notes",
    items: [
      {
        id: "campus-compass",
        number: "01",
        title: "Campus Compass",
        summary:
          "A country-aware support platform that helps international students settle in.",
        stack: [
          "Next.js 15",
          "React 19",
          "MongoDB",
          "Mongoose",
          "NextAuth",
          "Tailwind CSS",
          "Framer Motion",
          "Leaflet",
          "Google Gemini API",
        ],
        problem:
          "International students face different documents, banking/SIM rules, food needs and culture shocks depending on their home country.",
        built: [
          "Country-aware personalization using data-driven region tags with a 3-level fallback (country, then region group, then general content)",
          "Multi-step onboarding, role-based accounts (student, buddy, admin), arrival checklist with progress tracking, and step-by-step guides",
          "Live food finder using OpenStreetMap (Overpass, Nominatim, Leaflet) with diet classification and walking distances",
          "Peer matching with 1-to-1 chat, notifications, and block/report safety tools",
          "Gemini-powered AI assistant that only receives non-identifying context",
          "Admin console with 8 sections, including immutable activity logs; admins cannot read private chats",
        ],
        coolDetail:
          "privacy by design, so the AI never sees names, emails or private messages.",
        liveUrl: "https://campus-compass-pi-seven.vercel.app/",
        githubUrl: "https://github.com/ankitkumaryadav548/campus-compass",
        screenshots: [
          {
            src: "/projects/campus-compass/1.png",
            alt: "Campus Compass landing page with country-specific arrival overview",
            caption: "Landing & country overview",
          },
          {
            src: "/projects/campus-compass/2.png",
            alt: "Campus Compass student and admin login portal",
            caption: "Student & admin login",
          },
          {
            src: "/projects/campus-compass/3.png",
            alt: "Campus Compass student dashboard with arrival checklist and senior buddies",
            caption: "Student dashboard & buddies",
          },
        ],
      },
      {
        id: "nestmate",
        number: "02",
        title: "NestMate (HostelMatch)",
        summary:
          "Hostel allocation and roommate matching based on lifestyle, not background.",
        stack: [
          "Next.js (App Router)",
          "Tailwind CSS v4",
          "MongoDB",
          "Mongoose",
          "Jose",
          "Zod",
          "Axios",
        ],
        problem:
          "Colleges allocate hostel rooms and roommates manually, which causes conflicts over sleep, study and cleanliness habits.",
        built: [
          "A configurable system for hostels and rooms with bulk room creation, occupancy rules, and gender and year eligibility",
          "Secure auth with Jose JWT in httpOnly cookies, role guards and route protection",
          "A 4-step lifestyle questionnaire and student profiles",
          "A weighted matching engine over 7 lifestyle factors with deal-breaker exclusions and strict gender pools",
          "Privacy and fairness rules: students see only match percentages, and nationality or region is never used in scoring",
          "Admin directory with search, filters, pagination and student detail view",
        ],
        coolDetail: "the matching weights are configurable by admins.",
        liveUrl: "https://nestmate-xi.vercel.app/", // Paste deployed link here when ready
        githubUrl: "https://github.com/ankitkumaryadav548/nestmate",
        screenshots: [
          {
            src: "/projects/nestmate/4.png",
            alt: "NestMate HostelMatch student and administrator sign-in page",
            caption: "Student & admin login",
          },
          {
            src: "/projects/nestmate/5.png",
            alt: "NestMate student portal overview showing housing journey and readiness",
            caption: "Student overview portal",
          },
          {
            src: "/projects/nestmate/6.png",
            alt: "NestMate roommate matching screen with compatibility percentage scores",
            caption: "Roommate match scores",
          },
        ],
      },
      {
        id: "blood-donation-portal",
        number: "03",
        title: "Blood Donation Portal",
        summary:
          "A MERN app that connects blood donors with people who need blood.",
        stack: [
          "React",
          "Node.js",
          "Express",
          "MongoDB",
          "Mongoose",
          "JWT",
          "bcrypt",
          "Axios",
        ],
        problem:
          "Finding a matching donor quickly in an emergency is slow and unorganized.",
        built: [
          "JWT authentication with Donor, Recipient and Admin roles",
          "Donor profiles with blood group, location and availability toggle",
          "Blood requests with urgency levels and a matching search by blood group, availability and location",
          "Admin dashboard to manage users and requests, with blood group analytics",
        ],
        coolDetail: "uses a blood-group compatibility chart to find valid donors.",
        liveUrl: "https://bdpx.vercel.app/", // Paste deployed link here when ready
        githubUrl: "https://github.com/ankitkumaryadav548/Blood-Donation-Portal", // Paste GitHub repo link here (e.g. "https://github.com/ankitkumaryadav548/blood-donation-portal")
        screenshots: [
          {
            src: "/projects/blood-donation/10.png",
            alt: "Blood Donation Portal home page with quick donor search and login",
            caption: "Home & donor search",
          },
          {
            src: "/projects/blood-donation/11.png",
            alt: "Blood Donation Portal Top Life Savers donor leaderboard",
            caption: "Donor leaderboard",
          },
          {
            src: "/projects/blood-donation/12.png",
            alt: "Blood Donation Portal admin dashboard user management table",
            caption: "Admin user management",
          },
        ],
      },
      {
        id: "scms",
        number: "04",
        title: "SCMS (Smart City Management System)",
        summary:
          "A smart city platform that optimizes traffic, emergency dispatch and utility resources, with a Java algorithms engine behind it.",
        stack: [
          "React 18",
          "Vite",
          "Tailwind CSS",
          "Node.js",
          "Express",
          "Socket.io",
          "Java",
          "Spring Boot",
          "MongoDB",
          "Leaflet",
          "Chart.js",
        ],
        problem:
          "Cities need one system to manage traffic flow, emergency response and public utility allocation instead of separate tools.",
        built: [
          "React + Vite web app with 8 admin modules (Dashboard, Emergency, Citizens, Departments, Navigation, Booking, Traffic, Utility) and a separate citizen view",
          "Node.js/Express API with JWT auth, role-based access and Socket.io real-time events",
          "Java Spring Boot DSA engine implementing Dijkstra, A* pathfinding and Kruskal's MST, called by the API over REST",
          "MongoDB database, deployed across Vercel (client), Render (API) and Railway (engine)",
        ],
        coolDetail: "three separate services (React, Node, Java) working together.",
        featured: true,
        liveUrl: "https://scms-lac.vercel.app/",
        githubUrl: "https://github.com/ankitkumaryadav548/SCMS",
        screenshots: [
          {
            src: "/projects/scms/7.png",
            alt: "SCMS Smart Transit Navigator route planning and shortest-path comparison",
            caption: "Smart Transit Navigator",
          },
          {
            src: "/projects/scms/8.png",
            alt: "SCMS real-time traffic simulation and live city congestion heatmap",
            caption: "Live traffic simulation",
          },
          {
            src: "/projects/scms/9.png",
            alt: "SCMS Citizen Records admin control panel with search and filters",
            caption: "Citizen records admin",
          },
        ],
      },
      {
        id: "civic-connect",
        number: "05",
        title: "CivicConnect",
        summary:
          "A community issue tracker where citizens report problems and admins resolve them.",
        stack: [
          "React 19",
          "Vite",
          "Tailwind CSS v4",
          "Node.js",
          "Express",
          "MongoDB",
          "JWT",
          "Leaflet",
          "Recharts",
          "Cloudinary",
        ],
        problem:
          "Citizens struggle to report potholes, water leaks and waste issues, and authorities lack a clear view of what's pending.",
        built: [
          "Issue reporting with map location, categories and image upload (Cloudinary)",
          "Interactive Leaflet map showing issues with status markers",
          "Upvoting, comments, a personal dashboard and achievement badges",
          "Admin dashboard to update status (Open, In Progress, Resolved) and priority, with Recharts analytics for categories, monthly trends and resolution rate",
        ],
        coolDetail: "gamified badges encourage people to keep contributing.",
        liveUrl: "", // Paste deployed link here when ready
        githubUrl: "https://github.com/ankitkumaryadav548/CivicConnect-Project",
        screenshots: [
          {
            src: "/projects/civicconnect/13.png",
            alt: "CivicConnect municipal collaboration portal landing and complaint search",
            caption: "Portal home & search",
          },
          {
            src: "/projects/civicconnect/14.png",
            alt: "CivicConnect civic community leaderboard and top champions",
            caption: "Community leaderboard",
          },
          {
            src: "/projects/civicconnect/15.png",
            alt: "CivicConnect citizen rankings table with achievement badges and impact scores",
            caption: "Citizen badges & scores",
          },
        ],
      },
    ],
  },

  training: {
    heading: "training scrapbook",
    subheading: "where I leveled up",
    items: [
      {
        id: "dsa-placement-bootcamp",
        title: "DSA Placement Bootcamp",
        provider: "Lovely Professional University (LPU)",
        mode: "On-campus training",
        period: "Jun 2026 – Jul 2026",
        certificateUrl:
          "https://drive.google.com/file/d/1UEnY_E0zlc5yH1j9x3cEFhyy4eCM0Hpv/view?usp=sharing",
        certificateImage: "/certifications/Summer_training_certificate.png",
        bullets: [
          {
            text: "Learned core DSA: arrays, linked lists, stacks, queues, trees, graphs, sorting, searching, recursion and dynamic programming.",
          },
          {
            text: "Used Dijkstra, A* and Kruskal's MST in my SCMS project for route optimization and resource allocation.",
            projectId: "scms",
          },
          {
            text: "Solved coding problems and analyzed time and space complexity to prepare for interviews and online tests.",
          },
        ],
        tags: [
          "DSA",
          "Dijkstra",
          "A*",
          "Kruskal's MST",
          "Dynamic Programming",
          "Complexity Analysis",
        ],
      },
    ],
  },

  skills: {
    heading: "tiny superpowers",
    subheading: "hover or tap any fish in the tank to see where I used it",
    items: [
      // Languages
      {
        name: "JavaScript",
        category: "Languages",
        icon: "javascript",
        usedIn: [
          "Campus Compass",
          "NestMate",
          "Blood Donation Portal",
          "SCMS",
          "CivicConnect",
        ],
      },
      { name: "Java", category: "Languages", icon: "java", usedIn: ["SCMS"] },
      { name: "C++", category: "Languages", icon: "cplusplus", usedIn: [] },
      { name: "Python", category: "Languages", icon: "python", usedIn: [] },
      {
        name: "HTML/CSS",
        category: "Languages",
        icon: "htmlcss",
        usedIn: [
          "Campus Compass",
          "NestMate",
          "Blood Donation Portal",
          "SCMS",
          "CivicConnect",
        ],
      },

      // UI & Frameworks
      {
        name: "React",
        category: "UI & Frameworks",
        icon: "react",
        usedIn: ["CivicConnect", "Blood Donation Portal", "SCMS"],
      },
      {
        name: "Next.js",
        category: "UI & Frameworks",
        icon: "nextjs",
        usedIn: ["Campus Compass", "NestMate"],
      },
      {
        name: "Tailwind CSS",
        category: "UI & Frameworks",
        icon: "tailwindcss",
        usedIn: ["Campus Compass", "NestMate", "CivicConnect", "SCMS"],
      },
      {
        name: "Framer Motion",
        category: "UI & Frameworks",
        icon: "framermotion",
        usedIn: ["Campus Compass"],
      },
      {
        name: "Vite",
        category: "UI & Frameworks",
        icon: "vite",
        usedIn: ["SCMS", "CivicConnect"],
      },

      // Backend
      {
        name: "Node.js",
        category: "Backend",
        icon: "nodejs",
        usedIn: ["SCMS", "CivicConnect", "Blood Donation Portal"],
      },
      {
        name: "Express.js",
        category: "Backend",
        icon: "express",
        usedIn: ["SCMS", "CivicConnect", "Blood Donation Portal"],
      },
      {
        name: "Spring Boot",
        category: "Backend",
        icon: "springboot",
        usedIn: ["SCMS"],
      },
      {
        name: "REST APIs",
        category: "Backend",
        icon: "restapi",
        usedIn: [
          "Campus Compass",
          "NestMate",
          "Blood Donation Portal",
          "SCMS",
          "CivicConnect",
        ],
      },
      {
        name: "Socket.io",
        category: "Backend",
        icon: "socketio",
        usedIn: ["SCMS"],
      },
      {
        name: "JWT Authentication",
        category: "Backend",
        icon: "jwt",
        usedIn: [
          "Campus Compass",
          "NestMate",
          "Blood Donation Portal",
          "SCMS",
          "CivicConnect",
        ],
      },
      {
        name: "NextAuth",
        category: "Backend",
        icon: "nextauth",
        usedIn: ["Campus Compass"],
      },

      // Database
      {
        name: "MongoDB",
        category: "Database",
        icon: "mongodb",
        usedIn: [
          "Campus Compass",
          "NestMate",
          "Blood Donation Portal",
          "SCMS",
          "CivicConnect",
        ],
      },
      {
        name: "Mongoose",
        category: "Database",
        icon: "mongoose",
        usedIn: [
          "Campus Compass",
          "NestMate",
          "Blood Donation Portal",
          "SCMS",
          "CivicConnect",
        ],
      },
      {
        name: "PostgreSQL",
        category: "Database",
        icon: "postgresql",
        usedIn: [],
      },

      // Tools & Libraries
      {
        name: "Leaflet",
        category: "Tools",
        icon: "leaflet",
        usedIn: ["Campus Compass", "CivicConnect", "SCMS"],
      },
      {
        name: "Recharts",
        category: "Tools",
        icon: "recharts",
        usedIn: ["CivicConnect"],
      },
      {
        name: "Chart.js",
        category: "Tools",
        icon: "chartjs",
        usedIn: ["SCMS"],
      },
      {
        name: "Cloudinary",
        category: "Tools",
        icon: "cloudinary",
        usedIn: ["CivicConnect"],
      },
      {
        name: "Axios",
        category: "Tools",
        icon: "axios",
        usedIn: ["NestMate", "Blood Donation Portal"],
      },
      { name: "Zod", category: "Tools", icon: "zod", usedIn: ["NestMate"] },
      {
        name: "Git and GitHub",
        category: "Tools",
        icon: "github",
        usedIn: [
          "Campus Compass",
          "NestMate",
          "Blood Donation Portal",
          "SCMS",
          "CivicConnect",
        ],
      },
      {
        name: "Vercel",
        category: "Tools",
        icon: "vercel",
        usedIn: [
          "Campus Compass",
          "NestMate",
          "Blood Donation Portal",
          "SCMS",
        ],
      },
      // Uncomment if you use Postman:
      // { name: "Postman", category: "Tools", icon: "postman", usedIn: [] },

      // Core CS
      {
        name: "Data Structures and Algorithms",
        category: "Core CS",
        icon: "dsa",
        usedIn: ["SCMS"],
      },
      {
        name: "Dijkstra",
        category: "Core CS",
        icon: "dijkstra",
        usedIn: ["SCMS"],
      },
      {
        name: "A* Search",
        category: "Core CS",
        icon: "astar",
        usedIn: ["SCMS"],
      },
      {
        name: "Kruskal's MST",
        category: "Core CS",
        icon: "kruskal",
        usedIn: ["SCMS"],
      },
      {
        name: "Dynamic Programming",
        category: "Core CS",
        icon: "dp",
        usedIn: [],
      },
      {
        name: "Time/Space Complexity Analysis",
        category: "Core CS",
        icon: "complexity",
        usedIn: [],
      },
    ],
  },

  certifications: {
    heading: "trophy shelf",
    subheading: "pinned certificates & stamped badges earned along the way",
    items: [
      {
        id: "dsa-placement-bootcamp-cert",
        name: "DSA Placement Bootcamp",
        issuer: "Lovely Professional University (LPU)",
        year: "2026",
        credentialUrl:
          "https://drive.google.com/file/d/1UEnY_E0zlc5yH1j9x3cEFhyy4eCM0Hpv/view?usp=sharing",
        image: "/certifications/Summer_training_certificate.png",
        skills: [
          "DSA",
          "Dijkstra",
          "A*",
          "Kruskal's MST",
          "Dynamic Programming",
        ],
        trainingId: "dsa-placement-bootcamp",
        badgeColor: "#fce181",
      },
      {
        id: "oracle-ai-infrastructure",
        name: "OCI Certified AI Foundations Associate",
        issuer: "Oracle University",
        year: "2026",
        credentialUrl: "",
        image: "/certifications/Oracle_AI_Infrastructure.jpg",
        skills: ["Oracle Cloud", "AI Foundations", "Generative AI"],
        badgeColor: "#f5b995",
      },
      {
        id: "oracle-agentic-ai",
        name: "Agentic AI Certified Foundations Associate",
        issuer: "Oracle University",
        year: "2026",
        credentialUrl: "",
        image: "/certifications/Oracle_AgenticAI.jpg",
        skills: ["Agentic AI", "AI Agents", "LLMs"],
        badgeColor: "#f4d35e",
      },
      {
        id: "oracle-data-platform",
        name: "Oracle Data Platform 2025 Foundations Associate",
        issuer: "Oracle University",
        year: "2026",
        credentialUrl: "",
        image: "/certifications/oracleDatabase.jpg",
        skills: ["Oracle Database", "Data Platform", "SQL"],
        badgeColor: "#ffd9c2",
      },
      {
        id: "infosys-dbms-1",
        name: "Database Management System Part - 1",
        issuer: "Infosys Springboard",
        year: "2026",
        credentialUrl: "",
        image: "/certifications/DBMS1_certificate.jpg",
        skills: ["DBMS", "SQL", "Relational Modeling"],
        badgeColor: "#a8dadc",
      },
      {
        id: "infosys-dbms-2",
        name: "Database Management System Part - 2",
        issuer: "Infosys Springboard",
        year: "2026",
        credentialUrl: "",
        image: "/certifications/DBMS2_cerficate.jpg",
        skills: ["DBMS", "Normalization", "Transactions"],
        badgeColor: "#b8e0d2",
      },
      {
        id: "infosys-bi",
        name: "Introduction to Business Intelligence",
        issuer: "Infosys Springboard",
        year: "2025",
        credentialUrl: "",
        image: "/certifications/Infosys_BI.png",
        skills: ["Business Intelligence", "Data Analytics"],
        badgeColor: "#cdeac0",
      },
      {
        id: "iamneo-oop",
        name: "Object Oriented Programming",
        issuer: "iamneo · Lovely Professional University",
        year: "2026",
        credentialUrl: "",
        image: "/certifications/OOPs11_certficate-1.png",
        skills: ["OOP", "Classes & Objects", "Inheritance"],
        badgeColor: "#d6cdea",
      },
    ],
  },

  achievements: {
    heading: "achievements",
    items: [
      {
        id: "competitive-programming-leetcode-codechef",
        title: "Competitive Programming · LeetCode, CodeChef & GeeksforGeeks",
        description:
          "Solved 500+ DSA problems on LeetCode, CodeChef, and GeeksforGeeks, and earned the LeetCode 100 Days Badge for consistent problem solving over 100+ days.",
        year: "2026",
        type: "coding-profile",
        links: [
          { label: "LeetCode", url: "https://leetcode.com/u/Ankityadav54/" },
          { label: "CodeChef", url: "https://www.codechef.com/users/ankit_6191" },
          {
            label: "GeeksforGeeks",
            url: "https://www.geeksforgeeks.org/profile/ankityadavvak6",
          },
        ],
      },
      {
        id: "code-flux-2026-hackathon",
        title: "Code Flux 2026 Hackathon — Finalist",
        description:
          "Reached the final round of LPU's 36-hour hackathon (Sep 2026) with Civic Connect, collaborating in a team of four to build a MERN-based local issue platform.",
        year: "2026",
        type: "hackathon",
        proofUrl:
          "https://drive.google.com/file/d/1qXtyUOcIN0DLvghHCY8tVZdensZjY9G3/view",
        githubUrl: "https://github.com/ankitkumaryadav548/CivicConnect-Project",
      },
    ],
  },

  resume: {
    heading: "paper trail",
    subheading: "pull the sheet out of the folder to inspect or download",
    previewSummary: [
      "Education: Lovely Professional University — B.Tech CSE (2024–2028)",
      "Training: DSA Placement Bootcamp @ Lovely Professional University (LPU) (Jun 2026 – Jul 2026)",
      "Core Stack: TypeScript, Next.js, React, Node.js, MongoDB",
      "Highlights: 5 shipped projects including Campus Compass, NestMate & SCMS",
    ],
  },

  contact: {
    heading: "write me a letter",
    subheading: "drop a note in the envelope — I actually reply!",
    emailProvider: "emailjs",
  },

  buildNote: {
    triggerLabel: "psst, how was this built?",
    title: "how this portfolio was built",
    stackTags: [
      "Next.js (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    stackNotes: [
      "All doodles, the robot mascot and the aquarium are hand-written inline SVG",
      "Sounds are generated with the Web Audio API (no audio files)",
    ],
    keyDecisions: [
      "All content lives in one content.ts file, so the notebook view and the recruiter view always stay in sync.",
      "The page turn is a 3D transform (rotateY around the left spine) with perspective and a moving shadow, using only transform and opacity for smooth performance.",
      "The robot mascot is lazy-loaded so it does not slow the first load.",
    ],
    accessibilityAndPerformance: [
      "Keyboard navigation for the tabs, reduced-motion support, and a calm mode that turns off floating and page-turn effects.",
      "Lighthouse scores: [add my real numbers after I run the audit, or leave this line out]",
    ],
    challengeSolved: ["[I will write this myself]"],
    links: [
      {
        label: "Source code",
        url: "[add my portfolio GitHub repo URL later]",
      },
    ],
  },
};
