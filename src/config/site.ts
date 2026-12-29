export const siteConfig = {
  name: "Sakib Tamim",
  title: "Software Engineer (Web) | Frontend Developer",
  description:
    "Software Engineer (Frontend / Web) with hands-on experience building production web applications using Next.js, React, TypeScript, and Tailwind CSS. Experienced in integrating backend RESTful APIs, writing clean and reusable UI component architectures, and optimizing Core Web Vitals for responsive, client-facing platforms.",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://sakibtamim.github.io",
  apiBaseUrl:
    process.env.NEXT_PUBLIC_BASE_API_URL || "http://localhost:3900",

  email: "sakib.tamim@gmail.com",
  resumeUrl: "/pdf/Resume_MD_Nazmus_Sakib_Tamim.pdf",

  author: {
    name: "Sakib Tamim",
    website: "https://sakibtamim.github.io",
  },

  currentCompany: {
    name: "Purrfect Software Limited",
    link: "https://www.linkedin.com/company/purrfect-soft-ltd/",
  },

  introRoles: [
    "Software Engineer",
    "Frontend Developer",
    "Next.js Developer",
    "React Developer",
  ],

  links: {
    github: "https://github.com/sakibtamim",
    linkedin: "https://www.linkedin.com/in/sakibtamim",
    facebook: "#",
    instagram: "#",
    twitter: "#",
  },

  experiences: [
    {
      company: "Purrfect Software Limited",
      logo: "/images/company/purrfect.jpg",
      link: "https://www.linkedin.com/company/purrfect-soft-ltd/",
      period: "2025 – 2026",
      role: "Software Engineer (Web)",
      description:
        "Developed and maintained client-facing web applications using Next.js, React, and TypeScript, delivering production features across agile development cycles.",
      bullets: [
        "Developed and maintained client-facing web applications using Next.js, React, and TypeScript, delivering production features across agile development cycles.",
        "Built reusable UI component libraries with Tailwind CSS, collaborating closely with UI/UX designers to translate Figma design systems into responsive interfaces.",
        "Partnered with backend engineers to integrate RESTful APIs, defining shared TypeScript contracts and managing client-side data fetching workflows.",
        "Profiled and improved web application performance (Core Web Vitals and Lighthouse 90+), optimized bundle delivery, and participated in regular peer code reviews.",
      ],
      skills: [
        "Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand", "REST APIs", "Playwright", "Vitest"
      ],
    },
    {
      company: "Creative IT Institute",
      logo: "/images/company/cit.png",
      link: "/pdf/certificate.pdf",
      period: "Dec 2024 - Aug 2025",
      role: "Frontend Development with React",
      description:
        "Completed a comprehensive professional program covering modern frontend engineering, component architecture, and responsive web standards.",
      bullets: [
        "Mastered advanced React patterns, custom hooks, Context API, and state management with Redux Toolkit.",
        "Built responsive, mobile-first web applications adhering to WCAG accessibility guidelines and Core Web Vitals best practices.",
        "Engineered production-ready SPAs using modern tooling (Next.js, Tailwind CSS, Vite) and industrial version control workflows.",
      ],
      skills: ["React", "Redux", "Next.js", "JavaScript", "Tailwind CSS", "Bootstrap", "HTML5", "CSS3"],
    },
    {
      company: "Innoverse Technology",
      logo: "/images/company/innoverse.png",
      link: "#",
      period: "2022 – 2024",
      role: "IT Executive",
      description:
        "Provided technical support, systems maintenance, and digital asset management while improving operational efficiency.",
      bullets: [
        "Managed internal IT infrastructure, workstation deployments, and network configurations to support day-to-day operations.",
        "Resolved technical escalations, supported cross-functional team requests, and tracked hardware/software inventory workflows.",
      ],
      skills: ["IT Support", "Systems Administration", "Troubleshooting", "Inventory Management"],
    },
  ],

  projects: [
    {
      id: "purrfect-download-manager",
      name: "Purrfect Download Manager",
      tag: "Open-Source Desktop App",
      category: "Systems & Streaming",
      status: "Live",
      link: "https://sakibtamim.github.io/purrfect-download-manager/",
      github: "https://github.com/sakibtamim/purrfect-download-manager",
      isPublicRepo: true,
      image: "/project/purrfect-download-manager.png",
      bgImage: "/project/background.png",
      description:
        "Modern, lightweight desktop download manager built with Tauri v2 and Next.js 16, powered by aria2, yt-dlp, and ffmpeg with a Native Messaging browser extension bridge.",
      technologies: [
        "Tauri v2",
        "Rust",
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Tailwind CSS v4",
        "Zustand",
        "aria2",
        "yt-dlp",
        "FFmpeg",
        "Vitest",
      ],
      role: "Creator & Lead Engineer",
      features: [
        "Multi-connection desktop transfer engine powered by aria2, yt-dlp, and ffmpeg sidecar processes",
        "Companion Chrome & Firefox MV3 extension bridged via Native Messaging over a 0600 Unix domain socket",
        "DNS-resolving SSRF protection, multi-pass path traversal sanitization, and scoped deletion whitelisting",
        "Multi-drive storage management with pause/resume queues and progress window tracking",
        "Built with Tauri v2 (Rust), Next.js 16 (React 19), Zustand, and tested with Vitest and Cargo Test",
      ],
      highlights: [
        { label: "Type", value: "Open-Source Desktop App" },
        { label: "Framework", value: "Tauri v2 + Next.js 16" },
        { label: "Engines", value: "aria2 + yt-dlp + ffmpeg" },
        { label: "License", value: "Apache-2.0" },
      ],
    },
    {
      id: "sunshine-physio",
      name: "Sunshine Physiotherapy",
      tag: "Client Healthcare Platform",
      category: "Client Healthcare",
      status: "Live",
      link: "https://www.sunshineptc.com/",
      github: "",
      isPublicRepo: false,
      image: "/project/sunshine-physio.png",
      bgImage: "/project/background.png",
      description:
        "Patient engagement platform featuring multi-step clinical intake, injury triage workflows, and direct therapist appointment scheduling.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Drizzle ORM", "PostgreSQL", "Docker", "Playwright"],
      role: "Frontend Developer",
      features: [
        "Patient engagement platform with multi-step clinical intake and injury triage workflows",
        "Direct therapist appointment scheduling with automated confirmation flows",
        "Interactive patient clinical charting and rehabilitation progress tracking",
        "End-to-end integration test suites with Playwright validating booking flows and form submission logic",
        "Containerized local development and deployment environment configured with Docker",
      ],
      highlights: [
        { label: "Type", value: "Client Healthcare Platform" },
        { label: "Stack", value: "Next.js App Router" },
        { label: "Database", value: "PostgreSQL + Drizzle ORM" },
        { label: "Testing", value: "Playwright E2E" },
      ],
    },
    {
      id: "motion-connect",
      name: "Motion Connect",
      tag: "Client Healthcare Platform",
      category: "Client Healthcare",
      status: "Live",
      link: "#",
      github: "",
      isPublicRepo: false,
      image: "/project/motion-connect.png",
      bgImage: "/project/background.png",
      description:
        "Administrative and clinical dashboards for a multi-tenant healthcare platform across patient records, appointments, and care plans.",
      technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Zustand", "Zod", "Turborepo"],
      role: "Frontend Developer",
      features: [
        "Administrative and clinical dashboards managing patient records, appointments, and care plans",
        "Type-safe client forms with Zustand state management and Zod validation across clinical intake steps",
        "Granular role-based interface views for clinic administrators and practitioners",
        "Modular UI component library built with Tailwind CSS v4 and shadcn/ui primitives",
        "Monorepo architecture with optimized Turborepo build caching and shared packages",
      ],
      highlights: [
        { label: "Type", value: "Client Healthcare Platform" },
        { label: "Architecture", value: "Turborepo Monorepo" },
        { label: "State & Validation", value: "Zustand + Zod" },
        { label: "UI System", value: "Tailwind CSS v4 + shadcn/ui" },
      ],
    },
    {
      id: "motion-website",
      name: "Motion Mechanics",
      tag: "Client Healthcare Platform",
      category: "Client Healthcare",
      status: "Live",
      link: "#",
      github: "",
      isPublicRepo: false,
      image: "/project/motion-website.png",
      bgImage: "/project/background.png",
      description:
        "Modern clinical care web platform featuring interactive service catalogs, practitioner profiles, and appointment booking flows.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "SEO Schema"],
      role: "Frontend Developer",
      features: [
        "Interactive service catalogs, practitioner profiles, and appointment booking flows",
        "Structured JSON-LD SEO schema markup optimizing search indexing and visibility",
        "Fluid Framer Motion micro-interactions and responsive layout transitions",
        "Mobile-first responsive design delivering fast page rendering speeds across devices",
        "Accessible component design following semantic HTML and Core Web Vitals standards",
      ],
      highlights: [
        { label: "Type", value: "Client Healthcare Platform" },
        { label: "Motion", value: "Framer Motion" },
        { label: "SEO", value: "JSON-LD Schema" },
        { label: "Optimization", value: "Core Web Vitals" },
      ],
    },
    {
      id: "jasper",
      name: "Jasper",
      tag: "Open-Source Discord Engine",
      category: "Systems & Streaming",
      status: "Live",
      link: "https://github.com/sakibtamim/Jasper",
      github: "https://github.com/sakibtamim/Jasper",
      isPublicRepo: true,
      image: "/project/jasper.webp",
      bgImage: "/project/background.png",
      description:
        "Open-source Discord streaming engine using a custom yt-dlp stream pipeline, modular playback queues, and local audio stream caching.",
      technologies: ["TypeScript", "Node.js", "Discord.js", "yt-dlp", "FFmpeg", "Turborepo", "Vitest"],
      role: "Creator & Lead Engineer",
      features: [
        "Custom yt-dlp stream pipeline resolving CDN rate limits and audio throttling",
        "Modular multi-guild playback queues and local audio stream caching",
        "Responsive Discord slash-command interface with interactive voice state handling",
        "Lossless real-time audio transcoding and volume normalization via FFmpeg",
        "Automated unit and integration test suite with sub-second execution using Vitest",
      ],
      highlights: [
        { label: "Type", value: "Open-Source Discord Engine" },
        { label: "Core Engine", value: "Discord.js + FFmpeg" },
        { label: "Audio Pipeline", value: "yt-dlp Stream Engine" },
        { label: "Testing", value: "Vitest Suite" },
      ],
    },
    {
      id: "purrtrack",
      name: "PurrTrack",
      tag: "Open-Source Voice Analytics",
      category: "Systems & Streaming",
      status: "Live",
      link: "https://github.com/sakibtamim/purrtrack",
      github: "https://github.com/sakibtamim/purrtrack",
      isPublicRepo: true,
      image: "/project/purrtrack.png",
      bgImage: "/project/background.png",
      description:
        "Automated voice channel tracking bot monitoring member presence, session durations, and server engagement trends.",
      technologies: ["TypeScript", "Node.js", "Discord.js", "Drizzle ORM", "PostgreSQL", "Vitest"],
      role: "Creator & Lead Engineer",
      features: [
        "Automated voice channel telemetry monitoring member presence and session durations",
        "Database integration with PostgreSQL via Drizzle ORM for session logging and analytics",
        "Server activity query statistics and engagement trend reporting",
        "Discord.js v14 event-driven architecture with clean state management",
        "Hermetic automated test suite built with Vitest",
      ],
      highlights: [
        { label: "Type", value: "Open-Source Voice Analytics" },
        { label: "Runtime", value: "Node.js + TypeScript" },
        { label: "Database", value: "PostgreSQL + Drizzle ORM" },
        { label: "Testing", value: "Vitest Suite" },
      ],
    },
  ],

  skills: [
    {
      category: "Languages",
      items: [
        "TypeScript",
        "JavaScript",
        "HTML5",
        "CSS3",
        "SQL",
      ],
    },
    {
      category: "Frontend Development",
      items: [
        "Next.js",
        "React.js",
        "Tailwind CSS",
        "shadcn/ui",
        "Redux Toolkit",
        "Zustand",
        "Framer Motion",
        "Responsive Web Design",
        "Core Web Vitals",
      ],
    },
    {
      category: "Backend Awareness & Integration",
      items: [
        "RESTful APIs",
        "Node.js",
        "PostgreSQL",
        "Prisma ORM",
        "Drizzle ORM",
      ],
    },
    {
      category: "Testing, Tools & Workflow",
      items: [
        "Linux",
        "Docker",
        "Git",
        "GitHub",
        "Turborepo",
        "pnpm",
        "Playwright",
        "Vitest",
        "Vite",
        "Vercel",
        "Figma",
      ],
    },
  ],

  tagline: "Always Learning. Always Building.",
  location: "Savar, Dhaka, Bangladesh 🇧🇩",
  education: "B.Sc. in Computer Science & Engineering",

  about: [
    "Software Engineer (Frontend / Web) with hands-on experience building production web applications using Next.js, React, TypeScript, and Tailwind CSS. Experienced in integrating backend RESTful APIs, writing clean and reusable UI component architectures, and optimizing Core Web Vitals for responsive, client-facing platforms.",
    "At Purrfect Software Limited, I collaborate in agile sprint cycles to deliver responsive, client-facing web applications with a strong focus on Core Web Vitals, modular architecture, and shared TypeScript contracts.",
  ],

  status: {
    building: "Building @Purrfect Software Limited",
    collab: "Open to opportunities",
  },

  services: [
    {
      id: "frontend-development",
      title: "Frontend Development",
      description:
        "Crafting fast, responsive, and accessible web interfaces using modern frontend technologies. I focus on clean architecture, reusable components, and exceptional user experience across all devices.",
      icon: "Code2",
      imageLight: "/images/services/frontend-light.png",
      imageDark: "/images/services/frontend-dark.png",
      color: "#2563EB",
      darkColor: "#60A5FA",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
      footerLabel: "Responsive UI",
    },
    {
      id: "full-stack-development",
      title: "Full-Stack Development",
      description:
        "Building scalable full-stack applications with secure APIs, robust backend architecture, authentication, databases, and cloud deployment.",
      icon: "Layers3",
      imageLight: "/images/services/fullstack-light.png",
      imageDark: "/images/services/fullstack-dark.png",
      color: "#059669",
      darkColor: "#34D399",
      technologies: ["Next.js", "NestJS", "Node.js", "PostgreSQL", "Prisma", "Docker"],
      footerLabel: "APIs & Backend",
    },
    {
      id: "ui-ux-implementation",
      title: "UI/UX Implementation",
      description:
        "Transforming Figma designs into pixel-perfect, responsive, and accessible interfaces while maintaining performance, consistency, and design accuracy.",
      icon: "Sparkles",
      imageLight: "/images/services/uiux-light.png",
      imageDark: "/images/services/uiux-dark.png",
      color: "#7C3AED",
      darkColor: "#A78BFA",
      technologies: ["Figma", "HTML", "CSS", "Tailwind CSS", "Accessibility", "Animations"],
      footerLabel: "Design Systems",
    },
    {
      id: "performance-optimization",
      title: "Performance Optimization",
      description:
        "Optimizing web applications for speed, SEO, Core Web Vitals, code splitting, lazy loading, image optimization, and smooth user experiences.",
      icon: "Gauge",
      imageLight: "/images/services/performance-light.png",
      imageDark: "/images/services/performance-dark.png",
      color: "#EA580C",
      darkColor: "#FB923C",
      technologies: ["Lighthouse", "Core Web Vitals", "Next.js", "Image Optimization", "Caching", "SEO"],
      footerLabel: "Performance",
    },
    {
      id: "api-integration",
      title: "API Integration",
      description:
        "Integrating RESTful APIs and third-party services with secure authentication, efficient data fetching, and reliable state management.",
      icon: "DatabaseZap",
      imageLight: "/images/services/api-light.png",
      imageDark: "/images/services/api-dark.png",
      color: "#0891B2",
      darkColor: "#22D3EE",
      technologies: ["REST API", "TanStack Query", "Axios", "JWT", "OAuth", "Firebase"],
      footerLabel: "Data & APIs",
    },
    {
      id: "deployment-devops",
      title: "Deployment & DevOps",
      description:
        "Deploying production-ready applications with CI/CD pipelines, cloud hosting, containerization, and modern development workflows.",
      icon: "Cloud",
      imageLight: "/images/services/devops-light.png",
      imageDark: "/images/services/devops-dark.png",
      color: "#4F46E5",
      darkColor: "#818CF8",
      technologies: ["Vercel", "Netlify", "Docker", "GitHub Actions", "Cloudflare", "Linux"],
      footerLabel: "Deployment",
    },
  ],

  testimonials: [
    {
      quote: "A hardworking student in our Frontend Development with React course. They have solid skills in HTML, CSS, Bootstrap, and JavaScript, and consistently complete their work on time. Their ability to solve problems and communicate effectively shows promise for a successful career in frontend development.",
      author: "Md. Razibur Rahman",
      role: "Senior Faculty (Web & Software)",
      company: "Creative IT Institute",
    },
    {
      quote: "Sakib is a highly skilled frontend developer with a strong focus on Next.js, React, and TypeScript. During his work at Purrfect Software Limited, he has demonstrated an exceptional ability to build modern, responsive, and pixel-perfect layouts while keeping performance and clean code architecture a top priority.",
      author: "Arafat Zahan",
      role: "Lead JavaScript Engineer",
      company: "Purrfect Software Limited",
    },
  ],

  quotes: [
    {
      text: "Every bug has nine lives. 🐈",
      author: "Sakib Tamim",
    },
    {
      text: "There are 10 types of people in the world: those who understand binary, and those who don't.",
      author: "Anonymous",
    },
    {
      text: "A SQL query goes into a bar, walks up to two tables and asks, 'Can I join you?'",
      author: "Anonymous",
    },
    {
      text: "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
      author: "Anonymous",
    },
    {
      text: "If debugging is the process of removing software bugs, then programming must be the process of putting them in.",
      author: "Edsger W. Dijkstra",
    },
    {
      text: "To understand recursion, one must first understand recursion.",
      author: "Anonymous",
    },
    {
      text: "Code is like humor. When you have to explain it, it's bad.",
      author: "Cory House",
    },
    {
      text: "First, solve the problem. Then, write the code.",
      author: "John Johnson",
    },
    {
      text: "An optimist says the glass is half full. A pessimist says the glass is half empty. A programmer says the glass is twice as large as it needs to be.",
      author: "Anonymous",
    },
    {
      text: "Make it work, make it right, make it fast.",
      author: "Kent Beck",
    },
  ],

  posts: [
    {
      slug: "mastering-react-server-components",
      title: "Mastering React Server Components in Next.js 14",
      description: "A deep dive into Server Components, client boundaries, data fetching patterns, and performance optimizations in the Next.js App Router.",
      content: `React Server Components (RSC) represent a paradigm shift in how we build web applications. By allowing components to render on the server, RSCs enable faster page loads, smaller bundle sizes, and a more seamless user experience.

### Why Server Components?

Traditionally, React applications were client-side rendered (CSR). While this made interactions smooth, it resulted in large bundle sizes and slow initial page loads, especially on slower networks. Server components address this by running entirely on the server. They have direct access to database resources, file systems, and API endpoints without exposing sensitive tokens to the browser.

### The Client Boundary

One of the most common points of confusion is when to use Client Components vs Server Components. In Next.js, all components inside the app directory are Server Components by default. To make a component interactive (e.g. using useState, useEffect, or browser-only APIs), you must declare the "use client" directive at the top of the file.

Here is a simple guideline:
- **Server Components (Default)**: Fetch data, render static layouts, secure sensitive API keys, load large dependencies.
- **Client Components (use client)**: Add interactivity (click handlers, input forms), use state and lifecycle hooks, use browser-apis.

### Performance Benefits

By rendering components on the server, we ship zero client-side JavaScript for those components. This significantly improves the Time to Interactive (TTI) and Search Engine Optimization (SEO) score of your portfolio or corporate web app.`,
      category: "Web Dev",
      publishedAt: "July 15, 2026",
      readTime: "5 min read",
      image: "/project/background.png",
    },
    {
      slug: "why-we-choose-nestjs-prisma-postgres",
      title: "Choosing NestJS and Prisma for Scalable SaaS Backends",
      description: "An architectural review of building robust, type-safe API services using NestJS dependency injection, Prisma ORM, and PostgreSQL.",
      content: `When building backend systems, developers often look for predictability, scalability, and type safety. The combination of NestJS, Prisma, and PostgreSQL provides a solid foundation that addresses these needs elegantly.

### Predictability via NestJS Architecture

NestJS is heavily inspired by Angular, bringing a highly structured architecture to Node.js backend applications. Through the use of modules, controllers, and services, NestJS enforces dependency injection and separation of concerns. This ensures that as your SaaS or clinic management platform grows, the codebase remains clean, testable, and self-documenting.

### Type-Safe Queries with Prisma ORM

Traditional query builders or ORMs can sometimes lead to runtime errors due to incorrect schema mappings. Prisma solves this by generating a type-safe database client directly from a custom schema. If you rename a database column or change a relationship, TypeScript will immediately highlight all broken queries across your application during compilation.

### The Power of PostgreSQL

PostgreSQL remains the industry gold-standard for relational databases. It supports advanced features like JSONB columns, full-text search, and horizontal scaling. Combined with Prisma's auto-migrations, managing database schemas becomes automated, safe, and easily version-controlled.`,
      category: "Architecture",
      publishedAt: "June 28, 2026",
      readTime: "6 min read",
      image: "/project/background.png",
    },
    {
      slug: "practical-guide-tailwind-css-framer-motion",
      title: "A Practical Guide to Tailwind CSS and Framer Motion",
      description: "How to craft premium web interfaces with subtle micro-animations, custom HSL color systems, and high-performance physics-based motions.",
      content: `Modern web design is about details. Subtle animations, interactive hover states, and smooth layouts differentiate a basic site from a premium digital experience. Let's look at how to pair Tailwind CSS with Framer Motion to build stunning interfaces.

### Setting Up a Custom CSS Token System

Tailwind CSS lets you configure color tokens inside ` + "`tailwind.config.js`" + `. By utilizing HSL values wrapped in CSS variables, you can create themes that adapt dynamically to dark mode without writing duplicate utility classes. For example, using a background variable like ` + "`bg-neutral-50/50`" + ` allows seamless glassmorphism with high performance.

### Animating with Framer Motion

Framer Motion is a production-ready motion library for React. Unlike standard CSS transitions which can feel linear and rigid, Framer Motion uses spring-based physics for more organic and responsive movements.

Here is a simple example of a hover animation:
- **scale: 1.02** for interactive cards.
- **transition: { type: "spring", stiffness: 300, damping: 20 }** for smooth rebound.

### Performance Considerations

Always animate properties that trigger GPU acceleration rather than layout changes. Stick to animating ` + "`transform`" + ` (scale, translate, rotate) and ` + "`opacity`" + `. Avoid animating height, width, margin, or padding, as these force the browser to recalculate layouts, leading to layout shifts and frame drops.`,
      category: "UI/UX",
      publishedAt: "May 12, 2026",
      readTime: "4 min read",
      image: "/project/background.png",
    },
    {
      slug: "hidden-cost-css-shadow-glows-mobile",
      title: "The Hidden Cost of CSS Shadow-Glows on Mobile Layouts",
      description: "An optimization deep-dive into how drop-shadows and absolute layout animations can cause performance bottlenecks on mobile browsers.",
      content: `We've all been there: adding a beautiful pulse animation or an HSL drop-shadow to make an active status indicator or badge glow. In the browser, it looks smooth and premium. But test that same page on a mid-range Android phone, and you might notice stuttering or laggy scrolls. Why does this happen?

### The Painting Bottleneck

Every time a glowing element pulses, the browser is forced to trigger a "paint" cycle. CSS properties like ` + "`box-shadow`" + ` and ` + "`filter: drop-shadow()`" + ` are computationally expensive because they require the GPU to calculate pixel blur values dynamically on every frame.

When combined with layout changes or standard CSS transitions (like translating margins or padding), the browser runs a costly layout reflow *and* a paint reflow simultaneously.

### How to Optimize Glows

To achieve the same visual result without sacrificing mobile frame rates:
1. **Use hardware-accelerated transforms**: Stick to animating ` + "`transform`" + ` (scale) and ` + "`opacity`" + ` instead of changing box-shadow values directly.
2. **Overlay Pseudo-elements**: Render the glow shadow on an absolute ` + "`::before`" + ` or ` + "`::after`" + ` pseudo-element, and animate the pseudo-element's opacity instead of animating the parent element's box-shadow directly. This keeps the animation entirely on the GPU compositor thread!`,
      category: "Performance",
      publishedAt: "August 3, 2026",
      readTime: "4 min read",
      image: "/project/background.png",
    },
    {
      slug: "why-i-stopped-using-next-themes-css-toggles",
      title: "Why I Stopped Using next-themes for Simple Theme Toggles",
      description: "How inline script hydration and CSS variables can replace heavy theme providers to avoid page flashes and reduce JavaScript overhead.",
      content: `While ` + "`next-themes`" + ` is the go-to solution for managing dark/light modes in Next.js, it comes with a bundle size cost and hydration caveats. On simple portfolio websites where we only want to toggle a few colors, we can achieve light and dark themes using pure vanilla CSS variables and a minimal script block.

### The Flash of Light Theme

One of the biggest issues with client-side theme providers in React is the dreaded "Flash of Light Theme" (FOUC). If a user has dark mode set as their preference, the server renders the initial HTML as light. Once the JS hydrates on the client, the theme flips, causing a visible white flash.

### The Pure CSS Solution

To prevent this without a heavy library, we can drop a tiny blocking script in the ` + "`<head>`" + ` of our layout before the main bundles load:

` + "```html" + `
<script>
  (function() {
    const theme = localStorage.getItem('theme') || 'dark';
    document.documentElement.className = theme;
  })();
</script>
` + "```" + `

This runs immediately when the HTML is parsed, setting the class before the body is painted. We then define all color tokens as CSS variables under ` + "`.dark`" + ` and ` + "`:root`" + ` scopes. By doing this, we keep our bundle size tiny and ensure a smooth, flash-free user experience.`,
      category: "Web Dev",
      publishedAt: "August 18, 2026",
      readTime: "3 min read",
      image: "/project/background.png",
    },
  ],
};

export type SiteConfig = typeof siteConfig;
