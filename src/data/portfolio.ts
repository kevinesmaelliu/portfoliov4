export type CaseStudy = {
  slug: string;
  company: string;
  title: string;
  summary: string;
  href: string;
  accent: string;
  gradient: string;
  tags: string[];
  featured?: boolean;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "legal-entity-management",
    company: "IGS Energy",
    title: "Legal Entity Management",
    summary:
      "Helping sales reps manage company relationships in IMA 360, IGS' CRM for commercial and industrial customers.",
    href: "/work/legal-entity-management",
    accent: "#d9450b",
    gradient: "linear-gradient(135deg, #1f1b17, #2f251f)",
    tags: ["Enterprise CRM", "Revenue Operations"],
    featured: true,
  },
  {
    slug: "vehicle-inspections",
    company: "CarMax",
    title: "Vehicle Inspections App",
    summary:
      "An internal mobile app for high-volume inspections at America's largest used-car retailer.",
    href: "/work/vehicle-inspections",
    accent: "#f2994a",
    gradient: "linear-gradient(135deg, #0b0807, #21140e)",
    tags: ["Field Enablement", "Mobile"],
    featured: true,
  },
  {
    slug: "agentic-ai-content",
    company: "ServiceNow",
    title: "Agentic AI Content Systems",
    summary:
      "Design frameworks to increase AI agent adoption across the ServiceNow Platform.",
    href: "/work/agentic-ai-content-systems",
    accent: "#64d8cb",
    gradient: "linear-gradient(135deg, #0b1518, #1f2c2f)",
    tags: ["AI Adoption", "Design Systems"],
    featured: true,
  },
  {
    slug: "identity-access-management",
    company: "IGS Energy",
    title: "Identity Access Management",
    summary:
      "Redesigning a legacy management tool to improve employee onboarding and provisioning.",
    href: "/work/identity-access-management",
    accent: "#7dd3fc",
    gradient: "linear-gradient(135deg, #0b1520, #13263a)",
    tags: ["Workforce Tools", "Security"],
  },
  {
    slug: "igs-design-system",
    company: "IGS Energy",
    title: "Design System",
    summary:
      "Components and specialized design libraries to enable designers to do better work.",
    href: "/work/design-system",
    accent: "#c084fc",
    gradient: "linear-gradient(135deg, #1a1023, #2b1236)",
    tags: ["Design Systems", "Tooling"],
  },
  {
    slug: "twilio-unified-console",
    company: "Twilio x SCADpro",
    title: "Unified Console",
    summary:
      "Redesigning multiple tools and screens to accommodate builders—not just developers.",
    href: "/work/twilio-unified-console",
    accent: "#fb7185",
    gradient: "linear-gradient(135deg, #2b0a1a, #50122c)",
    tags: ["Platform", "Product Strategy"],
  },
  {
    slug: "google-home-gemini",
    company: "Google x SCAD School of Design",
    title: "Google Home with Gemini",
    summary: "A vision for how living with AI could be.",
    href: "/work/google-home-gemini",
    accent: "#fcd34d",
    gradient: "linear-gradient(135deg, #221603, #3d2910)",
    tags: ["Speculative Design", "AI Futures"],
  },
  {
    slug: "porsche-ev-interface",
    company: "Porsche Digital x SCAD School of Design",
    title: "EV Interface Concepts",
    summary: "Advanced prototyping for electric vehicle interfaces.",
    href: "/work/porsche-ev-interface",
    accent: "#38bdf8",
    gradient: "linear-gradient(135deg, #031225, #0a2239)",
    tags: ["Automotive", "Prototyping"],
  },
  {
    slug: "glides-app",
    company: "Personal Project",
    title: "Glides App",
    summary:
      "Consumer iOS app helping businesses to support busy people with their errands.",
    href: "/work/glides-app",
    accent: "#f9a8d4",
    gradient: "linear-gradient(135deg, #28111c, #43192d)",
    tags: ["Consumer", "iOS"],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "I would be more than confident if Kevin was leading the design and discovery of a product team at CarMax.",
    name: "Chris Henderson",
    role: "Lead Visual Designer, CarMax",
  },
  {
    quote:
      "Kevin was always curious and asked questions to more deeply understand products he was working on so he could further refine his design work. I would highly recommend him...",
    name: "David Yost",
    role: "SWE Manager, IGS Energy",
  },
  {
    quote:
      "[Kevin] impressed me with the very poignant questions he asked right out the gate. I felt inspired by the way he executed his work in such a methodical way.",
    name: "Josh Ortiz",
    role: "Staff Content Designer, ServiceNow",
  },
  {
    quote:
      "Working with Kevin was refreshingly collaborative. What impressed me most was his natural curiosity... Kevin also has a maturity that's rare for someone early in their career.",
    name: "Tyler Hagy",
    role: "Product Design Manager, IGS Energy",
  },
];

export type WritingEntry = {
  title: string;
  summary: string;
  href: string;
  label: string;
};

export const writing: WritingEntry[] = [
  {
    title: 'Death of the File and Birth of the "Data Atom"',
    summary:
      "Can we have data that's independent from the apps and hardware we use?",
    href: "/writing/data-atom",
    label: "Research log",
  },
  {
    title: "The Art of Gradual Improvement",
    summary:
      "How running and video games taught me to enjoy the process of learning and improving.",
    href: "/writing/gradual-improvement",
    label: "Essay",
  },
  {
    title: "My Approach to Learning Design",
    summary:
      "A reflection on my higher education journey and transitioning into my design career.",
    href: "/writing/learning-design",
    label: "Essay",
  },
];

export const contactLinks = [
  {
    label: "Email me",
    href: "mailto:kevinesmaell@outlook.com",
    description: "kevinesmaell@outlook.com",
  },
  {
    label: "DM me on LinkedIn",
    href: "https://www.linkedin.com/in/kevinesmael/",
    description: "Link opens in a new tab",
  },
  {
    label: "Schedule a coffee chat",
    href: "https://cal.com/hellokevin/coffeechat",
    description: "15 minutes, virtual or in-person",
  },
];
