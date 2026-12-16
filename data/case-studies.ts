import type { CaseStudy } from "@/types/portfolio";

export const caseStudies: CaseStudy[] = [
  {
    slug: "wyre-energy-management-system",
    description: "Frontend case study of WYRE Energy Management System. Client Admin was built from scratch; Client Dashboard work is shared. Ongoing since 2022.",
    lede: "An enterprise platform for monitoring and managing energy infrastructure across multiple locations. My work is the frontend: I built the Client Admin application, and I share the Client Dashboard with another engineer.",
    stackNote: "Frontend technologies used on Client Admin and the Client Dashboard. API integration is part of that frontend work.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "WYRE Energy Management System supports organizations that need to monitor and manage energy infrastructure across many locations. The product includes a Client Admin application and a Client Dashboard.",
          "I have been a Senior Frontend Engineer on the platform from 2022 to the present. The two applications have different ownership, and this case study keeps that distinction explicit.",
        ],
      },
      {
        id: "context",
        title: "Product context",
        paragraphs: [
          "Client organizations use the platform to administer branches, monitor devices, manage solar installations, and review operational reporting. The scale below is reported for the platform as a whole.",
        ],
        callout: {
          label: "Reported platform scale",
          items: [
            { term: "Client organizations", detail: "200+" },
            { term: "Branches", detail: "Approximately 6,000" },
            { term: "Monitored devices", detail: "30,000+" },
            { term: "Active use", detail: "Approximately 95% of client organizations" },
          ],
          note: "These figures describe reported platform scale. They are not results I attribute to my individual work.",
        },
      },
      {
        id: "functionality",
        title: "Product functionality",
        paragraphs: [
          "I work on two frontend applications. The scope below follows that split.",
        ],
        panels: [
          {
            label: "Primary responsibility",
            title: "Client Admin",
            paragraphs: [
              "I was primarily responsible for building the Client Admin frontend from scratch. It reached approximately 95% completion against its delivery target before another frontend engineer joined. That percentage is delivery completeness, separate from the platform’s reported rate of active client organizations.",
              "After that colleague joined, we continued extending the application. We now jointly manage and maintain it.",
            ],
            points: [
              "Client and branch administration",
              "Device monitoring and historical readings",
              "Branch posting reports and monitoring",
              "Solar onboarding and management",
              "Installation management",
              "Investor management",
              "Operational reporting and CSV exports",
              "Data tables, filters, and pagination",
              "System settings and configuration",
            ],
          },
          {
            label: "Shared implementation",
            title: "Client Dashboard",
            paragraphs: [
              "Frontend implementation was shared with another engineer. The dashboard changes its navigation and available pages to match the customer’s configuration: EMS only, EMS and Solar, or Solar only.",
            ],
            points: [
              "Codebase modernization and re-engineering",
              "Diesel Overview and Solar Overview pages",
              "Additional forms and tables",
              "UI restructuring of existing pages",
              "Frontend performance work",
              "Ongoing feature development and maintenance",
            ],
          },
        ],
      },
      {
        id: "role",
        title: "Role and responsibilities",
        paragraphs: [
          "My role is Senior Frontend Engineer. The responsibility is frontend engineering, including API integration from the client applications. I do not claim backend implementation or backend ownership.",
        ],
        points: [
          "Built the Client Admin frontend from scratch, then continued it jointly with another frontend engineer",
          "Share Client Dashboard implementation, limited to the contributions listed for that application",
          "Integrate APIs as part of frontend development",
        ],
      },
      {
        id: "implementation",
        title: "Technical implementation",
        paragraphs: [
          "Both applications use React.js, Redux, Ant Design, Chart.js, and Recharts.",
          "Performance work on the Client Dashboard addressed how the interface loads and updates. No verified performance percentages are included, because none were established for this case study.",
        ],
        points: [
          "Reducing unnecessary React re-renders",
          "Optimizing API requests and data fetching",
          "Improving chart rendering and large-dataset handling",
          "Lazy loading pages and components",
          "Redux state-management refactoring",
          "Improving initial loading and overall responsiveness",
        ],
      },
      {
        id: "considerations",
        title: "Engineering considerations",
        points: [
          "Client Admin had to cover administration, device monitoring, historical readings, reporting, solar, installations, investors, settings, tables, filters, pagination, and CSV exports in one operational frontend.",
          "About 95% of the Client Admin delivery target was reached before a second frontend engineer joined. Later work extended that application under joint ownership.",
          "The Client Dashboard has to expose different navigation and pages for EMS only, EMS and Solar, and Solar only.",
          "Dashboard performance work covered re-renders, data fetching, charts, large datasets, lazy loading, Redux structure, and initial load. Those items are areas of work, not measured outcomes.",
        ],
      },
      {
        id: "stage",
        title: "Stage",
        paragraphs: [
          "This is an ongoing engagement, from 2022 to the present. Client Admin is jointly managed and maintained with another frontend engineer. Client Dashboard work continues as shared feature development and maintenance.",
        ],
      },
    ],
  },
  {
    slug: "imperium-by-sterling-bank",
    description: "Pre-launch frontend case study for Imperium by Sterling Bank. Shared work on the customer dashboard and admin application in early to mid-2023.",
    lede: "A renewable energy platform for Sterling Bank, built before launch. I shared the frontend of the customer dashboard and the admin application with another engineer. The platform was not in customer use during this engagement.",
    notice: "Pre-launch development from early 2023 to mid-2023. The platform was not yet being used by customers during this engagement.",
    stackNote: "Frontend technologies used across the customer dashboard and the admin application.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "Imperium by Sterling Bank is a renewable energy product with a customer-facing dashboard and an administrative application. I worked as a Frontend Engineer from early 2023 to mid-2023.",
          "The development team had five people. Frontend implementation was shared with another frontend engineer across both applications.",
        ],
      },
      {
        id: "context",
        title: "Product context",
        paragraphs: [
          "This was pre-launch development. The platform was not yet being used by customers during my engagement, so this case study does not describe customer adoption, business outcomes, or performance metrics, and it does not describe a public launch.",
        ],
      },
      {
        id: "functionality",
        title: "Product functionality",
        paragraphs: [
          "The functionality below belonged to the product. Implementation of both applications was shared.",
        ],
        panels: [
          {
            label: "Shared frontend",
            title: "User Dashboard",
            points: [
              "Installed solar system monitoring",
              "Energy consumption management",
              "Subscription tracking",
              "Device status monitoring",
              "Subsequent solar installation requests",
              "Customer complaints and support",
            ],
          },
          {
            label: "Shared frontend",
            title: "Admin application",
            points: [
              "Customer and account management",
              "Solar retailer and service-provider management",
              "Installation and device assignment management",
              "Subscription and payment management",
              "Customer complaints and support management",
              "Business analytics and reporting",
            ],
          },
        ],
      },
      {
        id: "role",
        title: "Role and responsibilities",
        paragraphs: [
          "I was one of two frontend engineers. I did not solely own either application, and I did not own the UI/UX design. Where designs were supplied, I reviewed them and recommended refinements when something needed to change.",
        ],
        points: [
          "Authentication, registration, and verification interfaces",
          "API endpoint integration",
          "Charts and data visualizations",
          "Data tables and management interfaces",
          "Notifications",
          "Customer-facing and administrative workflows",
          "Review of supplied UI/UX designs and refinement recommendations",
        ],
      },
      {
        id: "implementation",
        title: "Technical implementation",
        paragraphs: [
          "The frontend stack was React.js, Redux, Ant Design, Chart.js, and Recharts. My work was interface implementation and API integration.",
          "Backend implementation is outside the scope of this case study.",
        ],
      },
      {
        id: "considerations",
        title: "Engineering considerations",
        points: [
          "Frontend work was shared with another engineer across a customer dashboard and a separate admin application.",
          "Authentication, registration, and verification interfaces were implemented against the APIs available during pre-launch development.",
          "Charts, tables, notifications, and both customer and admin workflows were built before the platform had customers.",
          "Supplied interface designs were reviewed, with recommendations where a refinement was needed. Design ownership remained with the people who provided the designs.",
        ],
      },
      {
        id: "stage",
        title: "Stage",
        paragraphs: [
          "The engagement ran from early 2023 to mid-2023 and closed while development was still pre-launch. What happened after that engagement is outside this case study.",
        ],
      },
    ],
  },
  {
    slug: "loan-management-platform",
    description: "Anonymized full-stack case study of a private-client loan management platform, from late 2018 to handover in April 2019.",
    lede: "An anonymized loan management platform for a private client, and my first full-stack client project. Customers could apply for loans and follow repayment. Administrators could review applications and manage disbursement, interest, and repayment.",
    notice: "Private-client engagement. The client’s identity, original product name, repository, and confidential business material are omitted.",
    stackNote: "Technologies used for the customer and administrator interfaces, the API, the database, and email.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "The platform covered the path from a loan application through repayment, with separate customer and administrator interfaces. The engagement ran from late 2018 to April 2019.",
          "The public title is Loan Management Platform. The client and the original product name stay private.",
        ],
      },
      {
        id: "context",
        title: "Product context",
        paragraphs: [
          "This was a private client project. I primarily led the full-stack implementation and occasionally received help from a friend on selected sections of the code.",
          "I handed the application to the client in April 2019. I did not monitor deployment or customer adoption after handover, so those outcomes are not part of this case study. No financial figures or transaction volumes are included.",
        ],
      },
      {
        id: "functionality",
        title: "Product functionality",
        panels: [
          {
            label: "Customer application",
            title: "Customer functionality",
            points: [
              "User registration and authentication",
              "Loan applications",
              "Loan repayment tracking",
              "Interest calculations and repayment schedules",
              "Loan history",
            ],
          },
          {
            label: "Administration",
            title: "Administrative functionality",
            points: [
              "Customer and account management",
              "Loan application review and approval",
              "Loan disbursement tracking",
              "Interest and repayment management",
              "Administrative dashboards",
            ],
          },
        ],
      },
      {
        id: "role",
        title: "Role and responsibilities",
        paragraphs: [
          "My role was Full-Stack Engineer. I primarily led the implementation below. A friend occasionally assisted with selected sections.",
        ],
        points: [
          "Frontend interfaces for customers and administrators",
          "PostgreSQL database schema and relationships",
          "Authentication and authorization",
          "Express API endpoints",
          "Loan application and approval workflows",
          "Interest calculations and repayment schedule logic",
          "Disbursement and repayment tracking",
          "SendGrid email integration",
          "Frontend and backend integration",
        ],
      },
      {
        id: "implementation",
        title: "Technical implementation",
        paragraphs: [
          "The interfaces were HTML, CSS, and vanilla JavaScript. The API was Node.js and Express.js. PostgreSQL held the data, and SendGrid sent email.",
          "Customer and administrator interfaces used the same application, approval, interest, and repayment behavior through the API.",
        ],
      },
      {
        id: "considerations",
        title: "Engineering considerations",
        points: [
          "This was my first full-stack client project, spanning the interfaces, database, API, authorization, and email.",
          "Interest calculations and repayment schedules had to stay consistent for customers and administrators.",
          "Application review, approval, disbursement, and repayment needed to work as one workflow.",
          "The engagement ended at handover in April 2019. Deployment and customer use after that date were outside what I observed.",
        ],
      },
      {
        id: "stage",
        title: "Stage",
        paragraphs: [
          "The application was handed to the client in April 2019. I did not subsequently monitor deployment or customer adoption.",
        ],
      },
    ],
  },
];
