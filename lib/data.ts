export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/contact" },
];

export const clients = [
  "Northbeam Health",
  "Fieldstone Logistics",
  "Auric Payments",
  "Lattice Robotics",
  "Harborline Insurance",
  "Kepler Analytics",
  "Driftwood Retail",
  "Ravelin Security",
];

export const services = [
  {
    index: "01",
    title: "Product Engineering",
    description:
      "Full-stack teams that take a product from first sketch to a stable release, and keep shipping after launch.",
    details: [
      "Web & mobile applications",
      "Design systems",
      "API architecture",
      "Technical discovery",
    ],
  },
  {
    index: "02",
    title: "Cloud & Infrastructure",
    description:
      "Infrastructure that stays boring under load: provisioned, observed, and priced the way finance expects.",
    details: [
      "Cloud architecture",
      "CI/CD pipelines",
      "Reliability engineering",
      "Cost optimization",
    ],
  },
  {
    index: "03",
    title: "Applied AI Systems",
    description:
      "Models and pipelines wired into real workflows, with evaluation and guardrails built in from day one.",
    details: [
      "Retrieval & search",
      "Workflow automation",
      "Model evaluation",
      "Data pipelines",
    ],
  },
];

export const process = [
  {
    index: "01",
    title: "Discover",
    description:
      "We map the system as it exists today: users, data, constraints, and the actual problem worth solving.",
  },
  {
    index: "02",
    title: "Architect",
    description:
      "A technical plan and a working prototype, reviewed together before a single line of production code is written.",
  },
  {
    index: "03",
    title: "Build",
    description:
      "Weekly releases, visible progress, and a codebase we would be comfortable handing you on day one.",
  },
  {
    index: "04",
    title: "Operate",
    description:
      "Monitoring, on-call rotation, and a roadmap for what the system needs next as usage grows.",
  },
];

export const work = [
  {
    slug: "northbeam-referral-platform",
    client: "Northbeam Health",
    title: "A referral platform built for hospital-grade uptime",
    category: "Product Engineering",
    year: "2026",
    summary:
      "Replaced a spreadsheet-based referral process with a real-time platform connecting 40 clinics, cutting patient wait time by a third.",
  },
  {
    slug: "fieldstone-dispatch-rebuild",
    client: "Fieldstone Logistics",
    title: "Rebuilding dispatch for 12,000 daily routes",
    category: "Cloud & Infrastructure",
    year: "2025",
    summary:
      "Migrated a legacy dispatch system to an event-driven architecture, reducing route-planning latency from minutes to seconds.",
  },
  {
    slug: "auric-fraud-models",
    client: "Auric Payments",
    title: "Fraud detection that adapts in production",
    category: "Applied AI Systems",
    year: "2025",
    summary:
      "Designed an evaluation and retraining pipeline that let Auric's fraud models update weekly without manual review bottlenecks.",
  },
  {
    slug: "lattice-fleet-console",
    client: "Lattice Robotics",
    title: "A single console for a robotics fleet of 300 units",
    category: "Product Engineering",
    year: "2024",
    summary:
      "Built a fleet-management console giving operators live telemetry, task queues, and diagnostics across every deployed unit.",
  },
  {
    slug: "harborline-claims-automation",
    client: "Harborline Insurance",
    title: "Cutting claims processing time from days to hours",
    category: "Applied AI Systems",
    year: "2024",
    summary:
      "Automated document intake and triage for claims adjusters, keeping a human in the loop for every high-value decision.",
  },
  {
    slug: "kepler-data-platform",
    client: "Kepler Analytics",
    title: "A data platform that survived a 40x growth curve",
    category: "Cloud & Infrastructure",
    year: "2024",
    summary:
      "Re-architected Kepler's ingestion layer to handle a forty-fold increase in event volume without a rewrite the following year.",
  },
];

export const stats = [
  { value: "9+", label: "Years in Operation" },
  { value: "60+", label: "Systems Shipped" },
  { value: "98%", label: "Client Retention" },
];

export const testimonials = [
  {
    quote:
      "They rebuilt our dispatch system in production without a single missed route. I still don't fully understand how.",
    name: "Rosa Delgado",
    role: "VP Engineering, Fieldstone Logistics",
  },
  {
    quote:
      "Parallax treats our roadmap like their own. Every recommendation came with a cost, a timeline, and a reason.",
    name: "Marcus Webb",
    role: "CTO, Auric Payments",
  },
  {
    quote:
      "We've worked with three other studios. This was the first one that left the codebase better than they found it.",
    name: "Priya Nathan",
    role: "Head of Product, Northbeam Health",
  },
  {
    quote:
      "The fraud model pipeline they built has run for a year without a single manual retrain. That's the whole point.",
    name: "Daniel Osei",
    role: "Director of Risk, Auric Payments",
  },
  {
    quote:
      "Clear communication, realistic timelines, and code review comments that actually taught our junior engineers something.",
    name: "Elena Vogel",
    role: "Engineering Manager, Kepler Analytics",
  },
];

export const founder = {
  name: "Sam Whitfield",
  role: "Founder & Principal Engineer",
  bio: [
    "Sam started Parallax after a decade building infrastructure at companies that scaled faster than their systems could handle. The studio exists to close that gap for other teams before it becomes a crisis.",
    "Every engagement is led hands-on: architecture reviews, code review, and production on-call. The team stays small enough that nothing ships without someone who understands the whole system signing off on it.",
  ],
};
