import type { CaseStudy } from "@/types/portfolio";

export const caseStudies: CaseStudy[] = [
  {
    slug: "commercehub",
    description: "Full-stack case study of CommerceHub, a completed and deployed single-merchant e-commerce platform with a customer storefront, merchant workspace, REST API, and PostgreSQL.",
    lede: "A completed, deployed e-commerce platform for a single merchant. Customers can browse, buy, and track orders. The merchant can run catalogue, inventory, fulfilment, marketing, and reporting from a separate workspace.",
    notice: "Portfolio demonstration store. Products and prices are fictional. Checkout runs in payment test mode, and no real money is taken. Paystack test-mode integration is implemented, but it has not been validated with a real test key.",
    stackNote: "Technologies used for the storefront, merchant workspace, REST API, database, and automated tests.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "CommerceHub is a single-merchant e-commerce platform. It combines a customer storefront, a merchant workspace, and a REST API backed by PostgreSQL.",
          "The product is complete and deployed. The live storefront is linked from this page. This case study describes the product, the engineering, and the verified test coverage. It does not claim customers, revenue, or other business outcomes.",
        ],
      },
      {
        id: "context",
        title: "Product context",
        paragraphs: [
          "A merchant needs one system that can sell products and also run the work behind those sales: catalogue, stock, orders, customers, discounts, and reporting. Customers need a storefront that supports browsing, checkout, and order tracking, including guest purchase.",
          "CommerceHub was built as a portfolio product to solve that operational problem end to end. The catalogue is demonstration data. Payment handling is limited to a simulated flow and an unvalidated Paystack test-mode adapter.",
        ],
      },
      {
        id: "functionality",
        title: "Product functionality",
        paragraphs: [
          "The product has two experiences: a customer storefront and a merchant workspace. Both talk to the same API.",
        ],
        panels: [
          {
            label: "Customer experience",
            title: "Storefront",
            paragraphs: [
              "Customers can discover products through the catalogue, categories, and search. They can inspect product variants, see sale pricing, read reviews, and save items to a wishlist. Cart and checkout support guest and authenticated customers. Buy Now and discount codes are part of checkout.",
            ],
            points: [
              "Product discovery, categories, and search",
              "Product variants and sale pricing",
              "Reviews and wishlist",
              "Cart and checkout for guest and authenticated customers",
              "Buy Now and discount codes",
              "Stock reservation and release",
              "Customer order tracking",
            ],
          },
          {
            label: "Merchant experience",
            title: "Merchant workspace",
            paragraphs: [
              "The merchant workspace covers the operational side of the store. Access is limited to the administrator role.",
            ],
            points: [
              "Dashboard",
              "Orders",
              "Products",
              "Inventory",
              "Customers",
              "Marketing",
              "Analytics",
              "Reports",
              "Settings",
            ],
          },
        ],
      },
      {
        id: "role",
        title: "Role and responsibilities",
        paragraphs: [
          "My role was Full-Stack Engineer. I designed and built the storefront, the merchant workspace, the REST API, the PostgreSQL data model, authentication, and the automated tests.",
        ],
        points: [
          "Customer storefront and merchant workspace",
          "REST API and PostgreSQL schema, including migrations",
          "Session-based authentication and role-based access",
          "Cart, checkout, stock reservation, and order tracking",
          "Merchant operations across catalogue, inventory, orders, customers, marketing, analytics, reports, and settings",
          "Rate limiting, CI on every pull request, and the automated test suite",
        ],
      },
      {
        id: "implementation",
        title: "Technical implementation",
        paragraphs: [
          "The web application is Next.js, React, and TypeScript. The API is Node.js and Express. PostgreSQL holds the data, with Prisma for the data layer. Shared request and response contracts keep the web app and API aligned.",
          "Authentication uses server-side sessions. Roles distinguish customers from the merchant administrator. The API is the authority for prices, stock, discounts, and payment state.",
          "Stock is reserved when an order is placed and released if the unpaid order is cancelled. Checkout supports guest and authenticated customers, Buy Now, and discount codes.",
          "A simulated payment flow works end to end. Paystack test-mode integration has been implemented, but it has not been validated with a real test key. This case study does not claim verified real payment processing.",
        ],
        points: [
          "REST API with session-based authentication and role-based access",
          "Database migrations and PostgreSQL constraints around price and stock",
          "Rate limiting on authentication attempts",
          "CI on every pull request",
          "Stock reservation at checkout and release for unpaid orders",
        ],
      },
      {
        id: "considerations",
        title: "Engineering considerations",
        points: [
          "Prices, stock, discount eligibility, and payment state had to stay on the server so the browser could not set the amount charged.",
          "Guest and authenticated checkout needed separate cart ownership, then a merge when a guest signed in.",
          "Stock reservation had to hold under concurrent checkout so two buyers could not both take the last unit.",
          "Unpaid orders needed a release path so reserved stock and discount uses could return to the catalogue.",
          "Payment confirmation could not trust the browser return from checkout. Only a verified provider result can mark an order paid.",
          "Paystack test-mode work is implemented, but it remains unvalidated against a real test key. Simulated payment is the verified end-to-end path.",
        ],
      },
      {
        id: "testing",
        title: "Testing",
        paragraphs: [
          "The platform is covered by 641 automated tests: 412 API tests, 153 web tests, and 76 end-to-end tests. API tests run against PostgreSQL. End-to-end tests exercise the storefront and merchant workflows in a browser.",
        ],
        callout: {
          label: "Automated test coverage",
          items: [
            { term: "API tests", detail: "412" },
            { term: "Web tests", detail: "153" },
            { term: "End-to-end tests", detail: "76" },
            { term: "Total", detail: "641" },
          ],
          note: "These figures describe automated tests. They are not user, revenue, or performance metrics.",
        },
      },
      {
        id: "stage",
        title: "Stage",
        paragraphs: [
          "CommerceHub is complete and deployed. The live application is linked from this page. Remaining payment work is validation of the Paystack test-mode integration with a real test key.",
        ],
      },
    ],
  },
  {
    slug: "wyre-energy-management-system",
    description: "Frontend case study of WYRE Energy Management System. Client Admin was built from scratch; Client Dashboard work is shared. Ongoing since 2022.",
    lede: "An enterprise platform for monitoring and managing energy infrastructure across multiple locations. My work is the frontend: I built the Client Admin application, and I share the Client Dashboard with another engineer.",
    stackNote: "Frontend technologies used on Client Admin and the Client Dashboard, including Framer Motion on the Solar Overview page. API integration is part of that frontend work.",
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
              "Framer Motion animations and interactions on the Solar Overview page",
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
          "Both applications use React.js, Redux, Ant Design, Chart.js, and Recharts. Framer Motion is part of the frontend work, including animations and interactions on the Solar Overview page.",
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
  {
    slug: "barberlink",
    description: "Backend case study of BarberLink, a real-time barber booking platform. Contract REST API work from July to September 2026, consumed by a separate frontend.",
    lede: "A real-time booking platform for barber shops. I contributed as a backend engineer on a contract from July to September 2026, building REST API and data-access functionality that a separate frontend application consumes.",
    notice: "Contract engagement. This case study describes verified backend API work. It does not claim ownership of the product, the public website, or the separate frontend, and it does not include usage or business metrics.",
    stackNote: "Technologies used for the REST API, data access, validation, and integrations. The public website is a separate frontend.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        paragraphs: [
          "BarberLink is a real-time barber booking platform. Customers can find shops and book visits. Shop owners, barbers, and administrators use the same backend for their own workflows.",
          "My role was Backend Engineer on a contract from July 2026 to September 2026. I contributed to the REST API and the data access behind it. A separate frontend application consumes that API. I did not build that frontend.",
        ],
      },
      {
        id: "context",
        title: "Product context",
        paragraphs: [
          "A booking product has to serve more than one kind of user. Customers need discovery and visits. Shops need profiles, staff, opening hours, services, and a way to hear about new visits. Owners need reviews and subscription billing. Administrators need a way to look across users and shops.",
          "The engagement was a delivered contract. This case study stays with the backend functionality I contributed. It does not treat the public website as my work, and it does not report customer counts, booking volumes, or revenue.",
        ],
      },
      {
        id: "architecture",
        title: "Backend architecture and responsibilities",
        paragraphs: [
          "The backend is a REST API on Node.js 20 and Express 4, using CommonJS. PostgreSQL holds the data, with Sequelize 6 as the data-access layer. The API is the boundary the separate frontend calls.",
          "The contribution was backend functionality for customers, shop owners, barbers, and administrators, plus the data access those routes rely on.",
        ],
        points: [
          "REST API and PostgreSQL data access consumed by a separate frontend",
          "Authentication and role-based access",
          "Shop profiles, staff, services, and nearby discovery",
          "Immediate and planned visit workflows",
          "Customer reviews and shop-owner replies",
          "Shop-owner subscription billing",
          "Administrative APIs for users, shops, statistics, and questionnaires",
        ],
      },
      {
        id: "functionality",
        title: "Product functionality",
        paragraphs: [
          "The areas below are backend workflows. Each one is exposed through the API for the separate frontend to use.",
        ],
        panels: [
          {
            label: "Access",
            title: "Authentication and roles",
            paragraphs: [
              "People can sign in with email and password, a phone one-time passcode, or Google Sign-In. Access then follows the role: customer, shop owner, barber, or administrator.",
            ],
            points: [
              "Email and password authentication",
              "Phone one-time passcodes",
              "Google Sign-In",
              "Role-based access for customers, shop owners, barbers, and administrators",
            ],
          },
          {
            label: "Shops",
            title: "Shop and staff management",
            paragraphs: [
              "Shop records carry the information a customer needs before booking, and the staff who work at that shop.",
            ],
            points: [
              "Shop profiles",
              "Opening hours",
              "Services and price ranges",
              "Shop images",
              "Nearby shop discovery",
              "Staff associated with a shop",
            ],
          },
          {
            label: "Visits",
            title: "Immediate and planned visits",
            paragraphs: [
              "Go Now is the immediate-visit flow. Planned visits are booked ahead. Both workflows can send a WhatsApp notification to the shop.",
            ],
            points: [
              "Go Now, for an immediate visit",
              "Planned visits",
              "WhatsApp notifications to shops",
            ],
          },
          {
            label: "Reputation and billing",
            title: "Reviews and subscriptions",
            paragraphs: [
              "Customers can leave reviews, and shop owners can reply. Shop owners also have subscription billing through Stripe.",
            ],
            points: [
              "Customer reviews",
              "Shop-owner replies",
              "Shop-owner subscription billing through Stripe",
            ],
          },
          {
            label: "Operations",
            title: "Administration",
            paragraphs: [
              "Administrative APIs cover the records an operator needs across the platform.",
            ],
            points: [
              "User administration",
              "Shop administration",
              "Statistics",
              "Questionnaires",
            ],
          },
        ],
      },
      {
        id: "implementation",
        title: "Technical implementation",
        paragraphs: [
          "Request validation uses Joi. Passwords are handled with bcrypt, and authenticated API access uses JWT. Google Sign-In is a second sign-in path alongside email and password and phone one-time passcodes.",
          "Twilio sends SMS and WhatsApp messages, including visit notifications to shops. Nodemailer sends mail over SMTP. Stripe is the subscription billing provider for shop owners. Shop images are stored with Cloudflare R2. Swagger describes the API as OpenAPI.",
          "These integrations sit behind the API. The separate frontend calls the API. It does not talk to the database, and this case study does not describe that frontend’s implementation.",
        ],
        points: [
          "Node.js 20, Express 4, and CommonJS",
          "PostgreSQL with Sequelize 6",
          "JWT, bcrypt, and Joi validation",
          "Google Sign-In, Twilio, and Nodemailer",
          "Stripe subscription billing",
          "Cloudflare R2 for shop images",
          "Swagger / OpenAPI for the API description",
        ],
      },
      {
        id: "considerations",
        title: "Engineering considerations",
        points: [
          "Customers, shop owners, barbers, and administrators share one API, so each route had to allow only the roles that should use it.",
          "Email and password, phone one-time passcodes, and Google Sign-In had to resolve to the same account model.",
          "Go Now and planned visits are different bookings. Shop notification still had to go out on WhatsApp for both.",
          "Subscription state and charges stay with Stripe on the server. The API does not trust a browser to decide whether a shop is subscribed.",
          "Shop images are stored in Cloudflare R2 and referenced by the API. Storage credentials stay on the server.",
          "The frontend is a separate application. Backend changes had to remain usable through the API without taking ownership of that interface.",
        ],
      },
      {
        id: "stage",
        title: "Stage",
        paragraphs: [
          "The contract ran from July 2026 to September 2026 and was delivered. The public website is linked from this page. That site is the separate frontend. This case study covers the REST API and data access I contributed.",
        ],
      },
    ],
  },
];
