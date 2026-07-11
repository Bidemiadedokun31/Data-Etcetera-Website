// Central content file — edit copy here without touching page markup.
// TODO items mark placeholder content that needs to be replaced with real
// company details (bios, logo, exact contact info, testimonials, etc.)

export const site = {
  name: "Data Etcetera",
  legalName: "Data Etcetera Limited",
  tagline: "IT Consultancy & Training That Moves Government and Industry Forward",
  shortDescription:
    "Data Etcetera Limited delivers IT consultancy and hands-on technical training across software development, AI, data, cloud, and cybersecurity, trusted by private companies, state and local governments, and individual learners in the U.S. and Nigeria.",
  // TODO: replace with real contact details once confirmed
  contact: {
    email: "info@strategysolutionltd.com",
    phone: "(TODO) 000-000-0000",
    address: "TODO: Street Address, City, State, ZIP",
  },
  social: {
    linkedin: "#",
    twitter: "#",
    facebook: "#",
  },
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  bullets: string[];
};

export const services: Service[] = [
  {
    slug: "cloud-cybersecurity",
    name: "Cloud & Cybersecurity",
    short: "Secure, well-architected cloud environments across AWS, Azure, and GCP.",
    description:
      "We design cloud infrastructure that is secure by default and help organizations harden existing environments, covering architecture, identity, compliance, and threat response.",
    bullets: [
      "Cloud architecture & migration (AWS, Azure, GCP)",
      "Security assessments & compliance readiness",
      "Identity & access management",
      "Threat monitoring & incident response",
    ],
  },
  {
    slug: "ai-agentic-ai",
    name: "AI & Agentic AI Application Development",
    short: "Practical AI adoption, from LLM-powered features to autonomous agentic workflows.",
    description:
      "We help organizations move from AI experimentation to production: retrieval-augmented applications, multi-agent automation, and AI features embedded directly into existing business workflows.",
    bullets: [
      "LLM & generative AI application development",
      "Agentic workflow & automation design",
      "AI strategy & readiness assessments",
      "Responsible AI governance & evaluation",
    ],
  },
  {
    slug: "software-development",
    name: "Software Development",
    short: "Custom web, mobile, and enterprise applications built for reliability at scale.",
    description:
      "We design, build, and modernize web, mobile, and enterprise applications using modern frameworks and engineering best practices, from greenfield builds to legacy system modernization.",
    bullets: [
      "Web & mobile application development",
      "Enterprise software modernization",
      "API design & systems integration",
      "Quality assurance & automated testing",
    ],
  },
  {
    slug: "data-engineering",
    name: "Data Engineering",
    short: "Reliable data pipelines and architecture that turn raw data into decisions.",
    description:
      "We architect and build the data infrastructure, including pipelines, warehouses, and lakes, that make trustworthy analytics and AI possible across your organization.",
    bullets: [
      "ETL / ELT pipeline design & automation",
      "Data warehouse & data lake architecture",
      "Data quality, governance & cataloging",
      "Analytics enablement & reporting infrastructure",
    ],
  },
  {
    slug: "devops",
    name: "DevOps",
    short: "Faster, safer software delivery through CI/CD and infrastructure automation.",
    description:
      "We implement DevOps practices that shorten release cycles and reduce risk: continuous integration and delivery, infrastructure as code, and observability built in from day one.",
    bullets: [
      "CI/CD pipeline design & implementation",
      "Infrastructure as Code (Terraform, CloudFormation)",
      "Containerization & orchestration (Docker, Kubernetes)",
      "Monitoring, logging & incident response",
    ],
  },
  {
    slug: "mlops",
    name: "MLOps",
    short: "Operationalizing machine learning models from experiment to production.",
    description:
      "We help data science teams ship and maintain models reliably: versioning, automated retraining, monitoring for drift, and reproducible deployment pipelines.",
    bullets: [
      "Model deployment & serving pipelines",
      "Experiment tracking & model versioning",
      "Model monitoring & drift detection",
      "ML infrastructure automation",
    ],
  },
  {
    slug: "storage-engineering",
    name: "Storage Engineering",
    short: "Enterprise storage architecture built for durability, performance, and recovery.",
    description:
      "We design and manage storage systems, on-premises and cloud, that keep critical data available, protected, and cost-efficient.",
    bullets: [
      "Enterprise storage architecture & capacity planning",
      "Backup, replication & disaster recovery",
      "Cloud & hybrid storage migration",
      "Storage performance tuning & cost optimization",
    ],
  },
  {
    slug: "system-administration",
    name: "System Administration",
    short: "Dependable infrastructure and support that keeps operations running.",
    description:
      "We provide systems and network administration support that keeps day-to-day IT operations stable, secure, and well-documented.",
    bullets: [
      "Server & network administration",
      "IT infrastructure support & maintenance",
      "Patch management & systems hardening",
      "Help desk & operational support",
    ],
  },
];

export type Director = {
  name: string;
  title: string;
  bio: string;
  photo?: string;
};

export const directors: Director[] = [
  {
    name: "Adetoy Abodunrin",
    title: "Director of Software Development and Operations",
    bio: "TODO: Add Adetoy's professional bio, covering background, industry experience, and academic credentials.",
    photo: "/team/adetoy-abodunrin.jpg",
  },
  {
    name: "Olamide Olajide",
    title: "Director of Data Engineering and Cyber Security Solutions",
    bio: "TODO: Add Olamide's professional bio, covering background, industry experience, and academic credentials.",
  },
  {
    name: "Bidemi Adedokun",
    title: "Director of AI and Agentic Solutions",
    bio: "TODO: Add Bidemi's professional bio, covering background, industry experience, and academic credentials.",
    photo: "/team/bidemi-adedokun.jpg",
  },
  {
    name: "Jeremiah Olayemi Adesina",
    title: "Director of Cloud and Hybrid Infrastructure",
    bio: "TODO: Other profile details to follow.",
    photo: "/team/jeremiah-adesina.jpg",
  },
];

export const industries = [
  {
    name: "Private Sector",
    description:
      "Technology consulting and workforce training for businesses looking to modernize systems, adopt AI, and build stronger technical teams.",
  },
  {
    name: "State, County & Local Government",
    description:
      "A long-standing partner to state, county, and local government agencies, including multi-year IT career development and workforce training programs across U.S. counties and Nigerian state and local governments.",
  },
  {
    name: "Individuals",
    description:
      "Career-focused technical training for individuals looking to break into or advance within IT, from foundational skills to specialized certifications.",
  },
];

export const trainingPrograms = [
  {
    name: "Software Development",
    description: "Full-stack fundamentals through advanced application development practices.",
  },
  {
    name: "AI & Agentic AI",
    description: "Practical, project-based training on applied AI and agentic automation.",
  },
  {
    name: "Data Engineering",
    description: "Pipelines, warehousing, and modern data platform tooling.",
  },
  {
    name: "DevOps & Cloud",
    description: "CI/CD, infrastructure as code, and cloud platform fundamentals.",
  },
  {
    name: "MLOps",
    description: "Deploying and operating machine learning systems in production.",
  },
  {
    name: "Cybersecurity",
    description: "Security fundamentals through hands-on defensive and compliance training.",
  },
  {
    name: "System Administration",
    description: "Core systems, networking, and infrastructure administration skills.",
  },
];

export const stats = [
  { label: "Years supporting government & industry IT", value: "10+" },
  { label: "U.S. & Nigeria government training partnerships", value: "Multiple" },
  { label: "Technical service & training domains", value: "8" },
  { label: "Client sectors served", value: "3" },
  {
    label: "Nigeria state & local government training programs, certifying students, youths & employees",
    value: "8",
  },
];
