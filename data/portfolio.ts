import type { Capability, ExperienceHighlight, Project, ProjectCategoryOption, Service } from "@/types/portfolio";

// Add only projects whose name, scope, contribution, category, and status have been confirmed.
// Leave `image` unset to keep the neutral case-study artwork. Set `image.src` to a public, brand-safe asset to replace it.
export const projects: Project[] = [
  {
    slug: "commercehub",
    name: "CommerceHub",
    summary: "Completed, deployed single-merchant e-commerce platform with a customer storefront and a merchant workspace. Checkout uses a simulated payment flow and a Paystack test-mode adapter that has not been validated with a real test key.",
    category: "e-commerce",
    status: "completed",
    stage: "Deployed",
    domain: "E-commerce",
    role: "Full-Stack Engineer",
    contribution: "Designed and built the storefront, merchant workspace, REST API, PostgreSQL data model, authentication, and automated tests.",
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma"],
    href: "/projects/commercehub",
    liveUrl: "https://commercehub-store.vercel.app/",
    featured: true,
  },
  {
    slug: "wyre-energy-management-system",
    name: "WYRE Energy Management System",
    summary: "Enterprise energy management software for organizations monitoring infrastructure across branches and devices. I built the Client Admin frontend and share Client Dashboard development with another engineer.",
    category: "enterprise",
    status: "in-progress",
    stage: "Ongoing",
    domain: "Enterprise Energy Management",
    period: "2022 – Present",
    role: "Senior Frontend Engineer",
    contribution: "Primary frontend ownership of Client Admin, now jointly maintained, and shared implementation of the Client Dashboard.",
    technologies: ["React.js", "Redux", "Ant Design", "Chart.js", "Recharts", "Framer Motion"],
    href: "/projects/wyre-energy-management-system",
    featured: true,
  },
  {
    slug: "imperium-by-sterling-bank",
    name: "Imperium by Sterling Bank",
    summary: "Renewable energy platform for Sterling Bank, developed before launch. I shared the customer dashboard and admin frontend with another engineer. The platform was not in customer use during this engagement.",
    category: "web-platform",
    status: "pre-launch",
    stage: "Pre-launch",
    domain: "Renewable Energy",
    period: "Early 2023 – Mid\u20112023",
    role: "Frontend Engineer",
    contribution: "Shared frontend implementation across both applications during pre-launch development, without sole ownership of either.",
    technologies: ["React.js", "Redux", "Ant Design", "Chart.js", "Recharts"],
    href: "/projects/imperium-by-sterling-bank",
    featured: true,
  },
  {
    slug: "loan-management-platform",
    name: "Loan Management Platform",
    summary: "Private-client platform for loan applications, repayment schedules, and administration. I led the full-stack implementation and handed the application over in April 2019. The client is not named.",
    category: "web-platform",
    status: "completed",
    stage: "Handed over",
    domain: "Loan management",
    period: "Late 2018 – April 2019",
    role: "Full-Stack Engineer",
    contribution: "Led the full-stack build for an anonymized private client, with occasional help on selected sections, through handover in April 2019.",
    technologies: ["HTML", "CSS", "Vanilla JavaScript", "Node.js", "Express.js", "PostgreSQL", "SendGrid"],
    href: "/projects/loan-management-platform",
    featured: true,
  },
  {
    slug: "barberlink",
    name: "BarberLink",
    summary: "Real-time barber booking platform. I contributed as a backend engineer to the REST API for authentication, shops, visits, reviews, subscription billing, and administration. A separate frontend consumes that API.",
    category: "web-platform",
    status: "completed",
    stage: "Delivered",
    domain: "Booking / Marketplace",
    period: "July 2026 – September 2026",
    role: "Backend Engineer",
    contribution: "Contract backend work on the REST API and data access, including authentication, shop and staff management, visit workflows, reviews, Stripe billing, and administrative APIs.",
    technologies: ["Node.js 20", "Express 4", "CommonJS", "PostgreSQL", "Sequelize 6", "JWT", "bcrypt", "Joi", "Google Sign-In", "Twilio", "Nodemailer", "Stripe", "Cloudflare R2", "Swagger"],
    href: "/projects/barberlink",
    liveUrl: "https://barberlink.uk/",
    featured: false,
  },
];
export const featuredProjects = projects.filter(project => project.featured);

export const projectCategories: readonly ProjectCategoryOption[] = [
  { id: "saas", label: "SaaS", description: "Subscription software and multi-tenant products." },
  { id: "enterprise", label: "Enterprise applications", description: "Internal systems and software for complex organizations." },
  { id: "dashboard", label: "Dashboards & analytics", description: "Tools that make operational data easier to understand." },
  { id: "e-commerce", label: "E-commerce", description: "Digital storefronts and commerce experiences." },
  { id: "web-platform", label: "Web apps & platforms", description: "Other web products, platforms, and marketplaces." },
];

// Add a highlight only when the organization, role, period, and contribution are confirmed.
export const experienceHighlights: ExperienceHighlight[] = [
  {
    organization: "WYRE Energies",
    role: "Senior Frontend Engineer",
    period: "2022 – Present",
    summary: "Frontend development for the WYRE Energy Management System, including the Client Admin application and Client Dashboard. The work includes React application modernization, feature development, data visualization, API integration, frontend performance optimization, and Framer Motion animations and interactions on the Solar Overview page.",
    href: "/projects/wyre-energy-management-system",
    linkLabel: "Read the WYRE case study",
  },
  {
    organization: "BarberLink",
    role: "Backend Engineer",
    period: "July 2026 – September 2026",
    summary: "Contract engagement on the REST API for a real-time barber booking platform. The backend covers authentication, role-based access, shop and staff management, immediate and planned visits, customer reviews, Stripe subscription billing, and administrative APIs. A separate frontend application consumes this API.",
    href: "/projects/barberlink",
    linkLabel: "Read the BarberLink case study",
  },
];

// Public contact destinations. Email is the primary channel. No form endpoint is configured.
export const publicContact = {
  email: "hassan4teck@gmail.com",
  github: "https://github.com/wazkayd",
  linkedin: "https://www.linkedin.com/in/wasiu-hassan-3825b4201/",
  whatsapp: "https://wa.me/2348028066341?text=Hello%20Wasiu%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20an%20opportunity.",
} as const;

export const capabilities: Capability[] = [
  {
    title: "Product engineering",
    description: "Translate user and business needs into focused, maintainable software.",
    focusAreas: ["Understand the problem and its users", "Shape a useful, achievable product scope", "Build software that can evolve with the product"],
  },
  {
    title: "Full-stack development",
    description: "Build cohesive web experiences across interfaces, services, and data.",
    focusAreas: ["Responsive, accessible user interfaces", "Application logic and service integration", "Data flows across the product experience"],
  },
  {
    title: "Technical direction",
    description: "Make clear architecture and delivery decisions that support a product’s next stage.",
    focusAreas: ["Architecture and implementation trade-offs", "Technical planning aligned with product goals", "Maintainability and delivery considerations"],
  },
  {
    title: "Product collaboration",
    description: "Work closely with founders and teams to shape scope, priorities, and useful outcomes.",
    focusAreas: ["Shared understanding of goals and constraints", "Clear communication through implementation", "Practical decisions as needs evolve"],
  },
];

export const services: Service[] = [
  {
    title: "Product discovery",
    description: "Clarify the problem, audience, and smallest useful product direction.",
    goodFit: "An early idea or a product decision that needs clearer problem and scope definition.",
    workIncludes: ["Understand the audience, need, and constraints", "Explore product and technical options", "Define a focused next step for the product"],
  },
  {
    title: "Web application development",
    description: "Design and build responsive applications with a maintainable technical foundation.",
    goodFit: "A new web product or a defined feature that needs thoughtful implementation.",
    workIncludes: ["Shape the interface around user needs", "Implement application behavior and integrations", "Consider accessibility, responsiveness, and maintainability"],
  },
  {
    title: "Product improvement",
    description: "Improve existing software through focused engineering and thoughtful iteration.",
    goodFit: "An existing product with a specific workflow, experience, or technical area to improve.",
    workIncludes: ["Understand the current product and constraints", "Prioritize a useful, manageable improvement", "Implement and review the change with the team"],
  },
];
