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
