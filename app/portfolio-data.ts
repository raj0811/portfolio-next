export const yearsOfExperience = "3.5+";

export type Flow = {
  n: [id: string, label: string, column: number, row: number, kind: string, description: string][];
  e: [from: string, to: string, label?: string][];
};

export type Schema = {
  t: { n: string; x: number; y: number; f: string[] }[];
  r: [from: string, to: string, cardinality: string][];
};

export type CaseStudySection = { title: string } & (
  | { kind: "cards"; items: { title: string; description: string; link?: string }[] }
  | { kind: "tags" | "list" | "prose"; items: string[] }
);

export type PortfolioEntry = {
  id: string;
  title: string;
  date: string;
  about: string;
  responsibilities: string[];
  stack: string[];
  flow: Flow;
  schema?: Schema;
  diagramNote?: string;
  company?: string;
  location?: string;
  intro?: string;
  summary?: string;
  highlights?: string[];
  impact?: [value: string, label: string][];
  motivation?: string[];
  sections?: CaseStudySection[];
  feedback?: string;
  tagline?: string;
  link?: string;
  repositoryUrl?: string;
};

type ExperienceRole = Omit<PortfolioEntry, "date"> & {
  company: string;
  location: string;
  startMonth: string;
  endMonth?: string;
};

const roles: ExperienceRole[] = [
  {
    id: "alphamale",
    title: "Full-Stack Engineer",
    company: "Alpha Male",
    location: "Mumbai",
    startMonth: "2026-11",
    intro: "Owning the e-commerce platform for a science-backed men’s wellness brand, from storefront to admin tools to deployment.",
    about: "Alpha Male is a science-backed men’s wellness brand focused on evidence-informed products and wellness solutions.",
    responsibilities: ["Created the e-commerce website for the brand’s products.","Built an admin panel to manage the online store and its operations.","Handled deployment of the website and supporting services on AWS."],
    stack: ["Node.js","NestJS","Next.js","MongoDB","AWS"],
    flow: {
      n: [
        ["cu","Customer",0,0,"ext","Shoppers browsing and ordering products."],
        ["fe","Next.js storefront",1,0,"core","Customer-facing website for the brand’s products."],
        ["api","NestJS API",2,0,"core","Backend services for catalogue, cart and orders."],
        ["db","MongoDB",3,0,"","Stores products, customers and orders."],
        ["ad","Admin panel",1,1,"ext","Internal tool to manage the store and its operations."],
        ["aws","AWS deployment",2,1,"","Hosting and deployment of the website and supporting services."],
      ],
      e: [
        ["cu","fe"],
        ["fe","api"],
        ["api","db"],
        ["ad","api"],
        ["api","aws"],
      ],
    },
    schema: {
      t: [
        {"n":"products","x":20,"y":10,"f":["_id|PK","name","price","stock"]},
        {"n":"orders","x":250,"y":10,"f":["_id|PK","customer_id|FK","status","total"]},
        {"n":"order_items","x":250,"y":170,"f":["order_id|FK","product_id|FK","qty"]},
        {"n":"customers","x":480,"y":10,"f":["_id|PK","name","email"]},
      ],
      r: [
        ["customers","orders","1:N"],
        ["orders","order_items","1:N"],
        ["products","order_items","1:N"],
      ],
    },
    diagramNote: "Schema is illustrative. Edit it to match your real collections.",
    summary: "Building the e-commerce experience, admin tools and deployment for a men’s wellness brand.",
    highlights: ["Created the e-commerce website for the brand’s products","Built an admin panel to run the online store and its operations","Deployed the website and supporting services on AWS"],
    link: "https://www.alphamale.co.in/",
  },
  {
    id: "thrivedge",
    title: "Founding Engineer & Team Lead",
    company: "Thrivedge Edutech (ClearN)",
    location: "Mumbai",
    startMonth: "2023-11",
    endMonth: "2026-09",
    intro: "Joined as a founding engineer, built the product from scratch and grew into team lead, owning backend architecture, reliability and mentoring.",
    about: "Thrivedge, now building ClearN, develops financial infrastructure for India’s education sector, helping institutions manage payments, reconciliation, payouts and financial operations in one place.",
    responsibilities: ["Designed and scaled distributed backend systems and microservices for high-volume transactions, focused on reliability, performance and observability.","Architected a unified payment microservices layer integrating multiple gateways, plus a settlement reconciliation engine adopted by 500+ institutions.","Introduced idempotency, asynchronous queue processing, retry orchestration and audit logging.","Built webhook analytics and reporting that gave support teams clear visibility.","Raised unit-test coverage and mentored engineers."],
    impact: [["500+","institutions using the reconciliation engine"],["2,000–2,500","transactions per day"],["₹25–30 Cr","monthly transaction volume"],["~50%","less manual reconciliation and support workload"],["~40%","fewer support interactions and meetings"],["99.9%","uptime, p95 < 300 ms, confirmation in 2 s"],["0.5→80%","test coverage in two months"],["~30%","fewer production incidents"]],
    stack: ["Node.js","NestJS","React","AWS","MongoDB","GraphQL","Payment gateways","Webhooks","Unit testing","Microservices"],
    sections: [
      {
        title: "Innovation",
        kind: "cards",
        items: [
          {
            title: "JWT and auth tool for Postman",
            description: "Built a tool to create, edit and sign JWTs and work with other auth schemes, so teams can test secured APIs in Postman without hand-crafting tokens.",
            link: "https://jwt-editor-alpha-v2.vercel.app/",
          },
          {
            title: "Webhook logs for clients",
            description: "Suggested and implemented webhook logs so clients can see every event sent to them, check delivery status and debug their own integrations.",
          },
          {
            title: "Reconciliation engine",
            description: "Suggested and implemented the settlement reconciliation engine that matches payments with settlements and flags mismatches.",
          },
        ],
      },
      {
        title: "Achievements",
        kind: "cards",
        items: [
          {
            title: "Unit-test coverage 0.5% → 80%",
            description: "Raised coverage in two months, which helped reduce production incidents by about 30%.",
          },
          {
            title: "Built a payment gateway product by myself",
            description: "Designed and built a payment gateway product end to end on my own.",
          },
        ],
      },
      {
        title: "Integrations",
        kind: "tags",
        items: ["Razorpay", "Cashfree", "CCAvenue", "Easebuzz", "PayU", "Other payment gateways", "WhatsApp API"],
      },
      {
        title: "Tech and patterns used",
        kind: "tags",
        items: ["Cron jobs", "Microservices", "Webhooks", "REST APIs", "GraphQL", "JWT"],
      },
      {
        title: "Also built",
        kind: "list",
        items: [
          "Built technology for KYC.",
          "Built tooling for the ops team.",
          "Designed a sandbox environment so clients can test payments safely.",
          "Used JWT-based authentication for secure access.",
        ],
      },
      {
        title: "Other responsibilities",
        kind: "list",
        items: [
          "Helped clients with API integration.",
          "Helped with tech hiring.",
          "Helped run tech audits after API integration.",
        ],
      },
    ],
    flow: {
      n: [
        ["erp","Institution ERPs",0,0,"ext","Education institutions and partners that start payments."],
        ["api","API layer",1,0,"core","GraphQL / REST entry point into the platform."],
        ["pay","Payment services",1,1,"core","Unified microservices layer that creates and tracks payments."],
        ["ad","Gateway adapters",2,1,"","One adapter per gateway so the rest of the platform stays gateway-agnostic."],
        ["gw","Payment gateways",3,1,"ext","Cashfree, Easebuzz, Razorpay, CCAvenue."],
        ["wh","Webhook receiver",3,2,"","Receives and verifies gateway callbacks."],
        ["id","Idempotency check",2,2,"","Drops duplicate events so a payment is never processed twice."],
        ["q","Async queue",1,2,"","Decouples webhook intake from processing for stable latency."],
        ["rt","Retry orchestration",0,2,"","Retries failed work with backoff instead of losing events."],
        ["rc","Reconciliation engine",1,3,"core","Matches payments with settlements and flags mismatches."],
        ["an","Reports & analytics",2,3,"","Webhook analytics and reconciliation reporting."],
        ["au","Audit log",0,3,"","Immutable trail of every state change."],
      ],
      e: [
        ["erp","api"],
        ["api","pay"],
        ["pay","ad"],
        ["ad","gw"],
        ["gw","wh"],
        ["wh","id"],
        ["id","q"],
        ["q","rt"],
        ["q","rc"],
        ["rc","an"],
        ["rc","au"],
      ],
    },
    schema: {
      t: [
        {"n":"institutions","x":20,"y":10,"f":["_id|PK","name","gateway_config","status"]},
        {"n":"payments","x":250,"y":10,"f":["_id|PK","institution_id|FK","amount","gateway","status","idempotency_key"]},
        {"n":"settlements","x":480,"y":10,"f":["_id|PK","institution_id|FK","utr","amount","settled_at"]},
        {"n":"webhook_events","x":250,"y":200,"f":["_id|PK","payment_id|FK","event","payload","processed"]},
        {"n":"audit_logs","x":20,"y":200,"f":["_id|PK","entity_id|FK","action","at"]},
      ],
      r: [
        ["institutions","payments","1:N"],
        ["settlements","payments","1:N"],
        ["payments","webhook_events","1:N"],
        ["payments","audit_logs","1:N"],
      ],
    },
    diagramNote: "Architecture and schema are illustrative. Edit them to match your real design.",
    summary: "Founding engineer who built the product from scratch and grew into team lead, on financial infrastructure for India’s education sector.",
    highlights: [
      "Architected a unified payment microservices layer and a settlement reconciliation engine used by 500+ institutions",
      "Handles 2,000–2,500 transactions a day and ₹25–30 Cr monthly, at ~99.9% uptime with p95 under 300 ms",
      "Cut manual reconciliation effort by ~50% and raised unit-test coverage from 0.5% to 80% in two months",
      "Introduced idempotency, async queues, retry orchestration and audit logging",
      "Built a JWT auth tool, webhook logs for clients and a payment sandbox for testing",
    ],
    link: "https://www.clearn.in/",
  },
  {
    id: "magicstep",
    title: "Backend Developer",
    company: "Magicstep Solution",
    location: "Remote",
    startMonth: "2023-03",
    endMonth: "2023-10",
    intro: "Early employee. Learned the product in depth, maintained it, shipped updates, then took ownership of a complete project vertical.",
    about: "Founded in 2020, Magicstep Solutions supports small and medium businesses with technology services that strengthen their online presence.",
    responsibilities: ["Developed and maintained Node.js backend services, shipping updates as product needs evolved.","Built and maintained APIs backed by MongoDB for multiple projects.","Collaborated across projects and documented APIs for clear integration and handover.","Owned a complete vertical: an inventory and billing platform for grocery retailers.","Developed a hotel guest-management module with check-in/out, tax-compliant invoices and PDF reporting."],
    stack: ["Node.js","MongoDB","HTML","CSS","APIs","Microservices"],
    flow: {
      n: [
        ["cl","Retailer / hotel staff",0,0,"ext","Business users of the platforms."],
        ["api","Node.js REST APIs",1,0,"core","Services built and maintained for multiple projects."],
        ["db","MongoDB",2,0,"","Persistent storage behind every API."],
        ["inv","Inventory & billing",1,1,"","Grocery retailer platform I owned end to end."],
        ["ho","Hotel guest module",2,1,"","Guest lifecycle, invoices and PDF reports."],
        ["doc","API docs & handover",0,1,"ext","Documented APIs for integration and handover."],
      ],
      e: [
        ["cl","api"],
        ["api","db"],
        ["api","inv"],
        ["api","ho"],
        ["doc","api"],
      ],
    },
    summary: "Early employee who learned the product in depth and took ownership of a complete project vertical.",
    highlights: ["Built and maintained Node.js APIs on MongoDB for multiple projects","Owned an inventory and billing platform for grocery retailers","Built a hotel guest-management module with tax-compliant invoices and PDF reports"],
    link: "https://www.linkedin.com/company/magicstep",
  },
];

const employmentDate = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const experience = roles.map((role) => {
  const start = employmentDate.format(new Date(role.startMonth));
  const end = role.endMonth ? employmentDate.format(new Date(role.endMonth)) : "Present";
  return { ...role, date: `${start} – ${end}` };
});

export const projects: PortfolioEntry[] = [
  {
    id: "sprint",
    title: "Sprint Board",
    date: "May 2026",
    tagline: "Jira-style sprint planning with a workflow canvas.",
    link: "https://sprint-board.urbanza.shop/",
    repositoryUrl: "https://github.com/raj0811/sprint-board.git",
    about: "A Jira-style board for planning sprints, managing tasks, inviting teammates and mapping workflows on an interactive canvas.",
    motivation: [
      "I used to jot down ideas for improving current projects or starting new ones in a notepad and in WhatsApp. When I wanted to revisit an idea, it was hard to find, and I often forgot about it altogether.",
      "I built Sprint Board to keep those ideas in one place and turn them into work I could act on. I can add a project, plan its sprints and break ideas down into tasks on a Jira-style board.",
    ],
    responsibilities: ["Sprint and task planning.","Drag-and-drop task management.","Teammate invitations.","Interactive workflow canvas."],
    stack: ["Next.js","React","Sprint planning","Drag and drop","Workflow canvas"],
    sections: [
      {
        title: "Current architecture",
        kind: "prose",
        items: [
          "The app runs entirely on Next.js. I was the only user when I built it, so I kept the frontend and backend in one app to save on deployment costs.",
        ],
      },
      {
        title: "Future updates",
        kind: "prose",
        items: [
          "I’ve started integrating the OpenAI API. The goal is to let you describe your project in plain language so the AI can draft a sprint plan, create tasks and generate a workflow diagram.",
          "I’m also separating the frontend and backend. Once that work is complete, I plan to open-source Sprint Board.",
        ],
      },
    ],
    feedback: "Tried Sprint Board? I’d love to hear your feedback and ideas for how I can improve it.",
    flow: {
      n: [
        ["ui","Next.js UI",0,0,"core","The whole product is built with Next.js."],
        ["bd","Drag-drop board",1,0,"","Tasks move between columns."],
        ["cv","Workflow canvas",2,0,"","Visual map of workflows."],
        ["iv","Invite teammates",0,1,"ext","Bring collaborators into a project."],
        ["ts","Task service",1,1,"","Creates, updates and orders tasks."],
        ["db","Data store",1,2,"","Persists projects, sprints and tasks."],
      ],
      e: [
        ["ui","bd"],
        ["bd","cv"],
        ["bd","ts"],
        ["iv","ts"],
        ["ts","db"],
      ],
    },
    schema: {
      t: [
        {"n":"projects","x":20,"y":10,"f":["_id|PK","name","owner_id|FK"]},
        {"n":"sprints","x":250,"y":10,"f":["_id|PK","project_id|FK","start","end"]},
        {"n":"tasks","x":250,"y":150,"f":["_id|PK","sprint_id|FK","assignee|FK","status"]},
        {"n":"members","x":480,"y":10,"f":["_id|PK","name","email"]},
        {"n":"workflows","x":20,"y":150,"f":["_id|PK","project_id|FK","nodes","edges"]},
      ],
      r: [
        ["projects","sprints","1:N"],
        ["sprints","tasks","1:N"],
        ["members","tasks","1:N"],
        ["projects","workflows","1:N"],
      ],
    },
    diagramNote: "Architecture and schema are illustrative. Edit them to match your real design.",
  },
  {
    id: "optimizer",
    title: "Payment Gateway Optimizer",
    date: "Feb 2024",
    tagline: "Centralised payment creation and rule-based gateway routing.",
    about: "Built centralised payment creation and routing services that choose a gateway using admin-defined rules and transaction-volume distribution, so no single gateway is overloaded and failures can be steered around.",
    motivation: [
      "I built this at Thrivedge Edutech, where we processed payments for hundreds of institutions through multiple gateways. We had committed to routing a share of our payment volume through each provider, so the team had to keep switching gateways manually in the configuration.",
      "I redesigned the payment flow so the optimizer selects a gateway for each payment. It compares the current transaction volume on each gateway with the agreed split and uses that information to keep routing on track.",
    ],
    responsibilities: ["Single payment-creation API in front of every gateway.","Routing engine driven by admin rules and volume split.","Gateway adapters for Cashfree, Easebuzz, Razorpay and CCAvenue.","Webhook handling that updates the ledger reliably."],
    stack: ["Node.js","NestJS","Payment gateways","MongoDB"],
    feedback: "Did you like the idea or want to discuss how it works? Reach out to me on WhatsApp.",
    flow: {
      n: [
        ["cl","ERP / client app",0,0,"ext","Any product that needs to collect a payment."],
        ["api","Payment API",1,0,"core","Single entry point to create payments."],
        ["ru","Admin rules",2,0,"ext","Rules configured by admins, such as priority per gateway."],
        ["vs","Volume stats",0,1,"ext","Transaction-volume distribution used for weighted routing."],
        ["rt","Routing engine",1,1,"core","Picks the gateway from rules and volume split."],
        ["cf","Cashfree",0,2,"",""],
        ["ez","Easebuzz",1,2,"",""],
        ["rz","Razorpay",2,2,"",""],
        ["cc","CCAvenue",3,2,"",""],
        ["wh","Webhook handler",1,3,"","Verifies callbacks and updates payment status."],
        ["lg","Ledger",2,3,"","Final record of each payment."],
      ],
      e: [
        ["cl","api"],
        ["api","rt"],
        ["ru","rt"],
        ["vs","rt"],
        ["rt","cf"],
        ["rt","ez"],
        ["rt","rz"],
        ["rt","cc"],
        ["cf","wh"],
        ["ez","wh"],
        ["rz","wh"],
        ["cc","wh"],
        ["wh","lg"],
      ],
    },
    schema: {
      t: [
        {"n":"gateways","x":20,"y":10,"f":["_id|PK","name","status","config_ref"]},
        {"n":"routing_rules","x":250,"y":10,"f":["_id|PK","gateway_id|FK","priority","weight_pct"]},
        {"n":"payments","x":20,"y":170,"f":["_id|PK","order_ref","amount","gateway_id|FK","status"]},
        {"n":"webhook_events","x":250,"y":170,"f":["_id|PK","payment_id|FK","event","processed"]},
      ],
      r: [
        ["gateways","routing_rules","1:N"],
        ["gateways","payments","1:N"],
        ["payments","webhook_events","1:N"],
      ],
    },
    diagramNote: "Architecture and schema are illustrative. Edit them to match your real design.",
  },
  {
    id: "canteen",
    title: "Canteen Payment Solution",
    date: "Sept 2025",
    tagline: "ERP-integrated digital canteen ordering with capture-at-will payments.",
    about: "An ERP-integrated payment module. Built digital canteen ordering, capture-at-will payments, approval workflows, transaction tracking, automated refunds and an order-management dashboard.",
    motivation: [
      "We noticed that many colleges were already using our payment gateway in their canteens. We spoke with several college clients about building a dedicated canteen solution. They liked the idea of giving students an easier way to order while keeping canteen accounts easier to reconcile.",
      "I built a flow where canteen staff can upload their menu and students can scan a QR code to browse items, place an order and pay. I also implemented capture-at-will payments, so the payment is authorised when the student orders and captured only after the order is approved.",
    ],
    responsibilities: [
      "Menu uploads for canteen staff and QR-based ordering for students.",
      "Digital canteen ordering inside the ERP.",
      "Capture-at-will payments with order approval before capture.",
      "Automated refunds and transaction tracking.",
      "Order-management dashboard.",
    ],
    stack: ["Node.js","NestJS","MongoDB","AWS"],
    feedback: "Like the concept or want to discuss how I built it? Reach out to me on WhatsApp.",
    flow: {
      n: [
        ["u","ERP user",0,0,"ext","Student, parent or staff placing an order."],
        ["api","Canteen API",1,0,"core","Entry point from the ERP."],
        ["or","Order service",2,0,"","Creates and tracks orders."],
        ["au","Authorise payment",2,1,"","Holds the amount without charging it."],
        ["ap","Approval workflow",1,1,"","Order is approved or rejected."],
        ["cp","Capture payment",0,1,"","Charges the held amount once approved."],
        ["rf","Automated refund",1,2,"","Releases or refunds on rejection or cancellation."],
        ["db","Order dashboard",0,2,"","Operators track orders and transactions."],
      ],
      e: [
        ["u","api"],
        ["api","or"],
        ["or","au"],
        ["au","ap"],
        ["ap","cp","approved"],
        ["ap","rf","rejected"],
        ["cp","db"],
        ["rf","db"],
      ],
    },
    schema: {
      t: [
        {"n":"menu_items","x":20,"y":10,"f":["_id|PK","name","price","available"]},
        {"n":"orders","x":250,"y":10,"f":["_id|PK","user_ref","status","total"]},
        {"n":"order_items","x":250,"y":160,"f":["order_id|FK","item_id|FK","qty"]},
        {"n":"payments","x":480,"y":10,"f":["_id|PK","order_id|FK","auth_id","captured"]},
        {"n":"refunds","x":480,"y":160,"f":["_id|PK","payment_id|FK","amount","status"]},
      ],
      r: [
        ["orders","order_items","1:N"],
        ["menu_items","order_items","1:N"],
        ["orders","payments","1:1"],
        ["payments","refunds","1:N"],
      ],
    },
    diagramNote: "Architecture and schema are illustrative. Edit them to match your real design.",
  },
  {
    id: "hotel",
    title: "Hotel Management System",
    date: "2023",
    tagline: "Guest lifecycle, tax-compliant invoices and PDF reports.",
    about: "Implemented guest lifecycle workflows, automated check-in/check-out, tax-compliant invoice generation and exportable PDF reporting.",
    responsibilities: ["Guest lifecycle management.","Automated check-in and check-out.","Tax-compliant invoice generation.","Exportable PDF reports."],
    stack: ["Node.js","Express.js","EJS","AWS","MongoDB"],
    flow: {
      n: [
        ["st","Hotel staff",0,0,"ext","Front-desk and admin users."],
        ["app","Express + EJS app",1,0,"core","Server-rendered admin interface and APIs."],
        ["gu","Guest lifecycle",2,0,"","Guest records and booking states."],
        ["ci","Check-in / out",2,1,"","Automated state changes and room assignment."],
        ["iv","Tax invoice",1,1,"","Generates tax-compliant invoices."],
        ["pd","PDF report",0,1,"","Exports invoices and reports as PDF."],
        ["db","MongoDB",3,1,"","Stores guests, rooms, bookings and invoices."],
      ],
      e: [
        ["st","app"],
        ["app","gu"],
        ["gu","ci"],
        ["ci","iv"],
        ["iv","pd"],
        ["ci","db"],
      ],
    },
    schema: {
      t: [
        {"n":"guests","x":20,"y":10,"f":["_id|PK","name","id_proof","phone"]},
        {"n":"bookings","x":250,"y":10,"f":["_id|PK","guest_id|FK","room_id|FK","check_in","check_out"]},
        {"n":"rooms","x":480,"y":10,"f":["_id|PK","number","type","rate"]},
        {"n":"invoices","x":250,"y":170,"f":["_id|PK","booking_id|FK","tax","total"]},
      ],
      r: [
        ["guests","bookings","1:N"],
        ["rooms","bookings","1:N"],
        ["bookings","invoices","1:1"],
      ],
    },
    diagramNote: "Architecture and schema are illustrative. Edit them to match your real design.",
  },
];

export const skillGroups = ["Backend","Architecture","Databases","Cloud","DevOps","Integrations","Frontend","Testing & tools","AI-assisted"];

export const skills: [name: string, initials: string, color: string, groups: string[]][] = [
  ["Node.js","Nd","#5FA04E",["Backend"]],
  ["Express.js","Ex","var(--foreground)",["Backend"]],
  ["NestJS","Ns","#E0234E",["Backend"]],
  ["REST APIs","Ap","#34D399",["Backend","Integrations"]],
  ["GraphQL","Gq","#E535AB",["Backend"]],
  ["Admin panels","Ad","#8B9DFF",["Backend"]],
  ["Role-based access","Rb","#F59E0B",["Backend"]],
  ["Microservices","Ms","#8B9DFF",["Architecture","Backend"]],
  ["Monolith","Mo","#A78BFA",["Architecture"]],
  ["Caching","Ca","#F59E0B",["Architecture"]],
  ["Idempotency","Id","#22D3EE",["Architecture","Integrations"]],
  ["Distributed systems","Ds","#E879F9",["Architecture"]],
  ["MongoDB","Mg","#47A248",["Databases"]],
  ["DynamoDB","Dy","#4053D6",["Databases"]],
  ["AWS","Aw","#FF9900",["Cloud","DevOps"]],
  ["Vercel","Vc","var(--foreground)",["Cloud"]],
  ["S3","S3","#E25444",["DevOps"]],
  ["Elastic Beanstalk","Eb","#FF9900",["DevOps"]],
  ["Amplify","Am","#FF9900",["DevOps"]],
  ["Certificate Manager","Cm","#DD344C",["DevOps"]],
  ["Load balancing","Lb","#8B9DFF",["DevOps"]],
  ["Docker","Dk","#2496ED",["DevOps"]],
  ["CI/CD","CI","#38BDF8",["DevOps"]],
  ["Git & GitHub","Gh","var(--foreground)",["DevOps","Testing & tools"]],
  ["Payment gateways","Pg","#22C55E",["Integrations"]],
  ["Webhooks","Wh","#F472B6",["Integrations"]],
  ["Async queues","Aq","#FBBF24",["Integrations"]],
  ["Retry patterns","Rp","#FB7185",["Integrations"]],
  ["Shiprocket","Sr","#7C3AED",["Integrations"]],
  ["React","Re","#61DAFB",["Frontend"]],
  ["Next.js","Nx","var(--foreground)",["Frontend"]],
  ["JavaScript","JS","#F7DF1E",["Frontend","Backend"]],
  ["HTML","H5","#E34F26",["Frontend"]],
  ["CSS","C3","#1572B6",["Frontend"]],
  ["Unit testing","Ut","#C21325",["Testing & tools"]],
  ["Postman","Pm","#FF6C37",["Testing & tools"]],
  ["GitHub Copilot","Cp","#A78BFA",["Testing & tools","AI-assisted"]],
  ["Claude","Cl","#D97757",["AI-assisted"]],
  ["Codex","Cx","#10A37F",["AI-assisted"]],
  ["Antigravity","Ag","#4285F4",["AI-assisted"]],
  ["Agentic coding","Ac","#E879F9",["AI-assisted"]],
];

export const resumeSkills = {
  "Architecture": [
    "Microservices",
    "Monolith",
    "Caching",
    "Idempotency",
    "Distributed systems"
  ],
  "Backend": [
    "Node.js",
    "Express.js",
    "NestJS",
    "REST APIs",
    "GraphQL",
    "Microservices",
    "Admin panels",
    "Role-based access control"
  ],
  "Databases": [
    "MongoDB",
    "DynamoDB"
  ],
  "Cloud & DevOps": [
    "AWS",
    "Vercel",
    "S3",
    "Docker",
    "CI/CD",
    "Elastic Beanstalk",
    "Certificate Manager",
    "Amplify",
    "Load balancing",
    "GitHub"
  ],
  "Integrations": [
    "Payment gateways",
    "Shiprocket",
    "Webhooks",
    "Async queues",
    "Retry patterns",
    "Idempotency",
    "Client integration support"
  ],
  "Frontend": [
    "React",
    "Next.js",
    "JavaScript",
    "HTML",
    "CSS"
  ],
  "Testing & tools": [
    "Unit testing",
    "Postman",
    "VS Code",
    "Android Studio",
    "GitHub Copilot"
  ],
  "AI-assisted": [
    "Claude",
    "Codex",
    "Antigravity",
    "Agentic coding workflows"
  ]
};

/* ------------------------------------------------------------------------------------------
 * Site shell + homepage content. Presentation components read only from here, so a future
 * API replaces this block, not the components.
 * ---------------------------------------------------------------------------------------- */

/** A run of text with an optional typographic treatment. */
export type Segment = [text: string, style?: "serif" | "outline" | "bold"];

export const contact = {
  email: "rpbarmaiya@gmail.com",
  enquiryHref: "mailto:rpbarmaiya@gmail.com?subject=Hello%20Raj",
  whatsapp: "https://wa.me/917000061754",
  github: "https://github.com/raj0811",
  linkedin: "https://www.linkedin.com/in/raj-barmaiya-40885221b/",
  instagram: "https://www.instagram.com/raj.082000/",
  resume: "/raj-barmaiya-resume.pdf",
};

/** Search-engine identity. Canonical origin is the www host (the apex 308-redirects to it). */
export const seo = {
  url: "https://www.meetraj.online",
  name: "Raj Barmaiya",
  alternateNames: ["Raj P Barmaiya", "Raj Barmaiya Mumbai", "Raj Barmaiya Software Engineer"],
  givenName: "Raj",
  familyName: "Barmaiya",
  jobTitle: "Backend Software Development Engineer",
  siteName: "Raj Barmaiya — Portfolio",
  shortName: "Raj Barmaiya",
  locale: "en_IN",
  city: "Mumbai",
  region: "Maharashtra",
  country: "IN",
  description: "Raj Barmaiya is a Mumbai-based backend software development engineer with 3.5+ years building payment gateway integrations, APIs, microservices and e-commerce platforms with Node.js, NestJS and AWS.",
  keywords: [
    "Raj Barmaiya", "Raj Barmaiya portfolio", "Raj Barmaiya software engineer", "Raj Barmaiya backend developer",
    "Raj Barmaiya Mumbai", "backend engineer Mumbai", "Node.js developer", "NestJS developer",
    "payment gateway integration", "fintech engineer", "microservices", "AWS", "full-stack engineer",
  ],
  knowsAbout: ["Node.js", "NestJS", "TypeScript", "Payment gateway integration", "Microservices", "GraphQL", "MongoDB", "PostgreSQL", "AWS", "Next.js", "React"],
  /** Profiles that should be linked to this person in search results (schema.org sameAs). */
  sameAs: [contact.linkedin, contact.github, contact.instagram],
  worksFor: { name: "Alpha Male", url: "https://www.alphamale.co.in/" },
  og: { tagline: "Backend Software Development Engineer", subline: "Payments · APIs · Microservices · E‑commerce", place: "Mumbai, India", host: "meetraj.online" },
  themeColor: "#191a1e",
};

export const site = {
  logo: "RB",
  nav: [
    { label: "Expertise", id: "services" },
    { label: "Approach", id: "approach" },
    { label: "Work", id: "work" },
    { label: "Experience", id: "experience" },
    { label: "Process", id: "process", homeOnly: true },
  ],
  hire: { label: "Open to new roles", id: "contact" },
  copyright: "© 2026 Raj Barmaiya",
  footerNote: "Designed & built with care · Mumbai, IN",
  cta: {
    title: [["Interested in "], ["working", "serif"]] as Segment[],
    titleEnd: "together?",
    body: "Open to backend and full‑stack roles in fintech and e‑commerce. I reply within 24 hours.",
    primary: { label: "Get in touch ↗", href: contact.enquiryHref },
    secondary: { label: "WhatsApp", href: contact.whatsapp },
  },
  /** "Next" link in each detail page footer, keyed by route. */
  next: {
    "/fintech": { label: "Next approach: DevOps & Scalability →", href: "/devops" },
    "/devops": { label: "Next approach: AI Agents I Use →", href: "/ai-agents" },
    "/ai-agents": { label: "Next approach: Fintech / Payment Gateways →", href: "/fintech" },
    "/projects/sprint": { label: "Next project: Payment Gateway Optimizer →", href: "/projects/optimizer" },
    "/projects/optimizer": { label: "Next project: Canteen Payment Solution →", href: "/projects/canteen" },
    "/projects/canteen": { label: "Next project: Hotel Management System →", href: "/projects/hotel" },
    "/projects/hotel": { label: "Next project: Sprint Board →", href: "/projects/sprint" },
    "/experience/alphamale": { label: "Next: Founding Engineer · ClearN →", href: "/experience/thrivedge" },
    "/experience/thrivedge": { label: "Next: Backend Developer · Magicstep →", href: "/experience/magicstep" },
    "/experience/magicstep": { label: "Next: Full-Stack Engineer · Alpha Male →", href: "/experience/alphamale" },
  } as Record<string, { label: string; href: string }>,
};

export type SkillShape = "circle" | "square" | "pill" | "hexagon" | "octagon" | "pentagon";
export type PlaygroundSkill = { label: string; color: string; icon: string; shape: SkillShape };

export const home = {
  meta: {
    title: "Raj Barmaiya — Software Development Engineer, Backend & Payments",
    description: "Raj Barmaiya — Software Development Engineer in Mumbai building reliable backend systems, payment gateway integrations and e-commerce platforms.",
  },
  hero: {
    badge: "Raj Barmaiya · Software Engineer · Mumbai",
    clockPrefix: "IST",
    clockSuffix: "3.5+ yrs shipping",
    lines: [
      [["I build "], ["reliable", "serif"]],
      [["backend", "outline"], [" systems"]],
      [["where money has"]],
      [["to be "], ["right.", "serif"]],
    ] as Segment[][],
    intro: [
      [["3.5+ years", "bold"], [" building "], ["production-ready APIs, microservices and integrations", "bold"], [" for fintech and D2C e-commerce. Based in Mumbai, Maharashtra."]],
      [["I started with full-stack training, then found I enjoy backend work most: the part where "], ["data, money and stock have to be correct every time.", "bold"]],
      [["I like clear APIs, careful integrations and systems that behave well when something fails. I build reliable webhook integrations for payment workflows and enjoy mentoring other engineers."]],
    ] as Segment[][],
    primary: { label: "Get in touch", id: "contact" },
    /** icon: github | linkedin | whatsapp | mail | instagram */
    socials: [
      { label: "GitHub", href: contact.github, icon: "github" },
      { label: "LinkedIn", href: contact.linkedin, icon: "linkedin" },
      { label: "WhatsApp", href: contact.whatsapp, icon: "whatsapp" },
      { label: "Email", href: `mailto:${contact.email}`, icon: "mail" },
      { label: "Instagram", href: contact.instagram, icon: "instagram" },
    ],
    secondary: { label: "See my work", id: "work" },
    resume: { label: "View resume", href: contact.resume },
  },
  playground: {
    title: "// my_stack.physics()",
    tip: "drag · throw · click empty space to blast",
    zeroG: "Zero‑G",
    shake: "Shake",
    add: "+ Add",
    /** icon: a key of the playground's icon map (brand logos from simple-icons, concepts from lucide). */
    skills: [
      { label: "React", color: "#3ee6ff", icon: "react", shape: "hexagon" },
      { label: "Next.js", color: "#ecebf3", icon: "nextjs", shape: "circle" },
      { label: "Node.js", color: "#c8ff3e", icon: "nodejs", shape: "hexagon" },
      { label: "NestJS", color: "#ff5c8a", icon: "nestjs", shape: "square" },
      { label: "MongoDB", color: "#4ade80", icon: "mongodb", shape: "pill" },
      { label: "AWS", color: "#ffb547", icon: "cloud", shape: "octagon" },
      { label: "TypeScript", color: "#5b9dff", icon: "typescript", shape: "square" },
      { label: "GraphQL", color: "#ff5cc8", icon: "graphql", shape: "pentagon" },
      { label: "Docker", color: "#3ea8ff", icon: "docker", shape: "pill" },
      { label: "Razorpay", color: "#8b6cff", icon: "razorpay", shape: "circle" },
      { label: "UI / UX", color: "#c8ff3e", icon: "pen", shape: "pentagon" },
      { label: "Animations", color: "#ff5c8a", icon: "sparkles", shape: "circle" },
      { label: "REST APIs", color: "#ecebf3", icon: "braces", shape: "square" },
      { label: "Webhooks", color: "#ffb547", icon: "webhook", shape: "hexagon" },
      { label: "CSS", color: "#3ee6ff", icon: "css", shape: "octagon" },
      { label: "Vercel", color: "#ecebf3", icon: "vercel", shape: "pentagon" },
      { label: "SEO", color: "#4ade80", icon: "search", shape: "circle" },
      { label: "Microservices", color: "#8b6cff", icon: "boxes", shape: "pill" },
    ] as PlaygroundSkill[],
  },
  marquee: ["Payments", "that reconcile", "Backend", "built to scale", "E‑commerce", "checkout that works", "Integrations", "that fail safely"],
  services: {
    eyebrow: "What I work on",
    title: [["Engineering experience in "], ["fintech", "serif"], [" and e‑commerce"]] as Segment[],
    intro: "I’m a software development engineer with 3.5+ years of experience building fintech and e‑commerce products — from payment gateway integrations to checkout flows running in production.",
    items: [
      { num: "01 / core focus", icon: "payments", color: "#c8ff3e", feature: true, title: "Payment Gateways", body: "Integrated Cashfree, Razorpay, Easebuzz, CCAvenue and PayU, with split payments, refunds and settlement reconciliation.", tags: ["Webhooks", "Idempotency", "Reconciliation"] },
      { num: "02", icon: "backend", color: "#3ee6ff", title: "Backend & Microservices", body: "APIs and services in Node.js and NestJS, built to retry safely and fail predictably.", tags: ["Node.js", "NestJS", "GraphQL"] },
      { num: "03", icon: "store", color: "#ff5c8a", title: "E‑commerce Platforms", body: "D2C storefront, admin panel and checkout, integrated with Shiprocket and WhatsApp.", tags: ["Next.js", "MongoDB", "Checkout"] },
      { num: "04", icon: "cloud", color: "#8b6cff", title: "Cloud & Delivery", body: "AWS deployments with CI/CD, load balancing, auto scaling and a fixed outbound IP for gateways.", tags: ["AWS", "CI/CD", "Docker"] },
    ] as { num: string; icon: "payments" | "backend" | "store" | "cloud"; color: string; feature?: boolean; title: string; body: string; tags: string[] }[],
  },
  stats: [
    { to: 3.5, decimals: 1, suffix: "+", label: "Years building production software" },
    { to: 500, decimals: 0, suffix: "+", label: "Institutions running on systems I built" },
    { to: 99.9, decimals: 1, suffix: "%", label: "Uptime with p95 under 300 ms" },
    { to: 5, decimals: 0, suffix: "×", label: "Payment gateways integrated end‑to‑end" },
  ],
  work: {
    eyebrow: "Selected work",
    title: [["Things I've "], ["shipped", "serif"]] as Segment[],
    items: [
      { id: "sprint", index: "01 · 2026", title: "Sprint Board", body: "Jira‑style sprint planning with a drag‑and‑drop workflow canvas.", color: "#8b6cff", preview: "board" },
      { id: "optimizer", index: "02 · 2024", title: "Payment Optimizer", body: "Centralised payment creation with rule‑based routing across gateways.", color: "#c8ff3e", preview: "routing" },
      { id: "canteen", index: "03 · 2025", title: "Canteen Payments", body: "ERP‑integrated digital ordering with capture‑at‑will payments.", color: "#ff5c8a", preview: "bars" },
      { id: "hotel", index: "04 · 2023", title: "Hotel Manager", body: "Guest lifecycle, tax‑compliant invoices and PDF reporting.", color: "#3ee6ff", preview: "rows" },
    ] as { id: string; index: string; title: string; body: string; color: string; preview: "board" | "routing" | "bars" | "rows" }[],
  },
  approach: {
    eyebrow: "Approach",
    title: [["My engineering "], ["experience", "serif"], [" and approach"]] as Segment[],
    link: "Read my approach ↗",
    items: [
      { href: "/fintech", num: "01", color: "#c8ff3e", visual: "pay", title: "Fintech / Payment Gateways", body: "Explore the payment flows I built, gateway integrations, and what I learned along the way." },
      { href: "/devops", num: "02", color: "#3ee6ff", visual: "ops", title: "DevOps & Scalability", body: "See how I deploy on AWS, scale with load balancers, and keep payment gateway traffic on a fixed IP." },
      { href: "/ai-agents", num: "03", color: "#8b6cff", visual: "ai", title: "AI Agents I Use", body: "How I use AI in the terminal and desktop apps for code, UI, images, and product copy." },
    ] as { href: string; num: string; color: string; visual: "pay" | "ops" | "ai"; title: string; body: string }[],
    terminal: { prompt: "> claude ", typed: "build checkout ui" },
  },
  mistakes: {
    eyebrow: "Lessons",
    title: [["What I "], ["messed up", "serif"], [" and how I fixed it"]] as Segment[],
    intro: "Three incidents that taught me how to recover data, reconcile payments, and get an API back online.",
    link: "Read the full story ↗",
    colors: { "deleted-table": "#ff5c8a", "split-payments": "#c8ff3e", "domain-expiry": "#3ee6ff" } as Record<Incident["id"], string>,
  },
  experience: {
    eyebrow: "Experience",
    title: [["Early engineer at "], ["3 startups", "serif"]] as Segment[],
    intro: "I join early, own the hard parts, and ship. From backend developer to founding engineer and team lead — I care about systems where data, money and stock have to be right.",
    resumeLabel: "View resume",
    detailsLabel: "View architecture & details",
    jobs: [
      { id: "alphamale", when: "Nov 2026 — Present · Mumbai", role: "Full‑Stack Engineer", company: "Alpha Male", url: "https://www.alphamale.co.in/", body: "Built the brand's e‑commerce site and store admin panel, deployed on AWS.", chips: ["Next.js", "NestJS", "MongoDB", "AWS"] },
      { id: "thrivedge", when: "Nov 2023 — Sep 2026 · Mumbai", role: "Founding Engineer & Lead", company: "ClearN", url: "https://www.clearn.in/", body: "Unified payment microservices and reconciliation engine for 500+ institutions — 2,000+ transactions/day, ₹25–30 Cr monthly, ~50% less manual reconciliation, test coverage 0.5% → 80%.", chips: ["Node.js", "NestJS", "React", "GraphQL", "Webhooks"] },
      { id: "magicstep", when: "Mar 2023 — Oct 2023 · Remote", role: "Backend Developer", company: "Magicstep", url: "https://www.linkedin.com/company/magicstep", body: "Owned an inventory & billing platform for grocery retail and a hotel guest‑management module.", chips: ["Node.js", "MongoDB", "REST APIs"] },
    ],
  },
  process: {
    eyebrow: "How I work",
    title: [["From spec to "], ["production", "serif"]] as Segment[],
    steps: [
      { title: "Understand", body: "Clarify requirements, edge cases and failure modes before writing code." },
      { title: "Design", body: "Plan APIs, data models and integration flows that are easy to reason about." },
      { title: "Build & test", body: "Ship in small, reviewed increments with tests around the critical paths." },
      { title: "Release & monitor", body: "Deploy through CI/CD, watch logs and metrics, and reconcile what matters." },
    ],
  },
  contact: {
    eyebrow: "Get in touch",
    /** "\n" marks a line break. */
    title: [["Let's build \nsomething "], ["reliable", "serif"]] as Segment[],
    body: "Open to backend and full‑stack roles in fintech and e‑commerce. Reach out about a role or a system you're building — I reply within 24 hours.",
    orb: ["Say", "hello ↗"],
    ring: "• OPEN TO NEW ROLES • BACKEND • PAYMENTS • E‑COMMERCE ",
    links: [
      { label: "WhatsApp ↗", href: contact.whatsapp, external: true },
      { label: contact.email, href: `mailto:${contact.email}` },
      { label: "GitHub ↗", href: contact.github, external: true },
      { label: "LinkedIn ↗", href: contact.linkedin, external: true },
    ],
  },
};

/* Incidents: what went wrong and how it was recovered (homepage teaser + /mistakes page). */
export type Incident = { id: "deleted-table" | "split-payments" | "domain-expiry"; title: string; summary: string; impact: string; fix: string; lesson: string };

export const incidents: Incident[] = [
  {
    id: "deleted-table",
    summary: "Restored from backup, then rebuilt the missing transactions from logs and payment webhooks.",
    title: "I accidentally deleted an entire table",
    impact: "Very early in my career, I accidentally deleted an entire database table that held transaction records. The backup restored most of the data, but some transactions were still missing.",
    fix: "I compared the restored records with our application logs and saved payment webhook logs to identify the missing transactions. I wrote a backfill script to reinsert those records and preserve their original created_at and updated_at timestamps.",
    lesson: "I learned to double-check the target before running destructive queries, test backups by restoring them, and keep enough transaction history to recover records that a backup misses.",
  },
  {
    id: "split-payments",
    summary: "Over ₹10 lakh settled to the wrong account — corrected by re-routing new payments until the balance was right.",
    title: "A split-payment configuration sent money to the wrong account",
    impact: "We misconfigured the destination IDs for split payments, so settlement went to one account. More than ₹10 lakh landed in the split account instead of the main account. The institution told us that transferring the money back required approval and would take time.",
    fix: "I temporarily routed the portion of new payments due to the split account to the main account to offset the difference. When that portion was larger than the remaining adjustment, I split it again. The main account received only what it was still owed, and the rest went to the split account. I resumed normal routing once the balance was corrected.",
    lesson: "I learned to verify destination IDs against actual settlements, reconcile each account separately, and cap any correction at the outstanding difference.",
  },
  {
    id: "domain-expiry",
    summary: "Stood up a fallback domain, moved DNS to Route 53, then redirected traffic back once .com returned.",
    title: "An expired domain took our APIs offline",
    impact: "At a previous organisation, our .com domain expired and clients could no longer reach our APIs. Access took time to return after renewal. I was a fresher then, and seeing a domain expiry take down every API made a big impression on me.",
    fix: "We registered the matching .in domain as a temporary endpoint and asked clients to use it. We moved DNS hosting from Squarespace to Amazon Route 53. Once the .com domain was reachable again, we redirected .in traffic back to it.",
    lesson: "I learned that renewals need a clear owner and reminders, and that a fallback endpoint and timely client updates can make an outage easier to handle.",
  },
];
