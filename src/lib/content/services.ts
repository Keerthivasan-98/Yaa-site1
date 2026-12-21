/**
 * Services, with the exact wording from yaacreations.com.
 * `title` and `description` are as printed on the old Services page; `page` is the full old service page.
 */
import type { Faq } from "./faqs";
import { legacyServicePages, type LegacyPage } from "./legacy";

/**
 * Search layer for a service page. Kept apart from the legacy wording so the body copy stays as migrated.
 * Every claim here restates what the service page itself says: keep the two in sync.
 */
export type ServiceSeo = {
  /** <title> without the brand suffix. Keyword first; 44 characters or fewer so the full title fits in 60. */
  title: string;
  /** Page H1: the service as people search for it. */
  h1: string;
  /** Meta description, 150 to 160 characters. */
  description: string;
  keywords: string[];
  /** 40 to 60 word direct answer shown at the top of the page: the passage answer engines quote. */
  answer: string;
  faqs: Faq[];
};

export type Service = {
  slug: string;
  title: string;
  description: string;
  page: LegacyPage;
  updatedAt: string;
  seo: ServiceSeo;
};

const p = legacyServicePages;

export const services: Service[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    description:
      "Tailored Software Development Services solutions are the backbone of modern business innovation. Our expert developers create bespoke applications that precisely align with your unique business processes, enhancing operational efficiency and providing you with a competitive edge.",
    page: p.customSoftware,
    updatedAt: "2026-12-20",
    seo: {
      title: "Custom Software Development Services",
      h1: "Custom Software Development Services",
      description:
        "Custom software development company in India building ERP, CRM, web and mobile applications and modernizing legacy systems. Talk to Yaa Creations today.",
      keywords: [
        "custom software development company in India",
        "custom software development services",
        "custom ERP software development",
        "custom CRM development",
        "enterprise application development",
        "legacy system modernization",
      ],
      answer:
        "Yaa Creations builds custom software around your business processes: enterprise applications such as custom ERP and CRM systems, web and mobile applications, system integrations and legacy system modernization. A six-step process of discovery, strategy, agile development, testing, deployment and support takes each project from idea to a maintained product.",
      faqs: [
        {
          question: "What kind of custom software does Yaa Creations build?",
          answer:
            "Yaa Creations builds enterprise applications including custom ERP and CRM systems, business process and integration software, cloud-native web applications, and native and cross-platform mobile apps for iOS and Android. The team also modernizes legacy systems by assessing, migrating and upgrading them without disrupting operations.",
        },
        {
          question: "Which technologies does Yaa Creations use for custom software development?",
          answer:
            "Backend work uses Java, Python, .NET and Node.js; frontends use React, Angular and Vue.js; mobile apps use Swift, Kotlin and React Native. Projects run on AWS, Azure or Google Cloud with MySQL, PostgreSQL or MongoDB databases, and Docker, Kubernetes and Jenkins for DevOps.",
        },
        {
          question: "What is the custom software development process at Yaa Creations?",
          answer:
            "The process has six steps: discovery, an in-depth consultation to understand your vision; strategy, the solution design and technology choice; agile, iterative development; testing for quality and performance; deployment and system integration; and ongoing support with maintenance and continuous improvement.",
        },
      ],
    },
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description:
      "In today’s mobile-first world, we design and develop cross-platform mobile applications that provide exceptional user experiences Software Development Services. Whether you need an iOS, Android, or hybrid application, our team creates intuitive, high-performance mobile solutions that engage users and drive business growth.",
    page: p.mobile,
    updatedAt: "2026-12-20",
    seo: {
      title: "Mobile App Development Company in India",
      h1: "Mobile App Development Services",
      description:
        "Mobile app development company in India building native iOS and Android apps and cross-platform apps with React Native and Flutter, from idea to app store.",
      keywords: [
        "mobile app development company in India",
        "mobile app development services",
        "iOS app development",
        "Android app development",
        "React Native app development",
        "Flutter app development company",
      ],
      answer:
        "Yaa Creations develops native iOS apps in Swift and Android apps in Kotlin, cross-platform apps with React Native, Flutter and Xamarin, and secure enterprise mobile applications. The service is end to end: discovery, user-centric design, scalable architecture, app store launch and ongoing updates.",
      faqs: [
        {
          question: "Does Yaa Creations build both iOS and Android apps?",
          answer:
            "Yes. Yaa Creations builds native iOS apps in Swift and native Android apps in Kotlin, with performance tuning and UI/UX design tailored to each platform. For one app on both platforms, the team builds cross-platform apps from a unified codebase using React Native, Flutter or Xamarin.",
        },
        {
          question: "Should I choose native or cross-platform app development?",
          answer:
            "Choose native development in Swift or Kotlin when you need platform-specific performance and a UI tailored to each platform. Choose cross-platform development with React Native or Flutter when you want one unified codebase with native-like performance on both iOS and Android. Yaa Creations builds both.",
        },
        {
          question: "Does Yaa Creations support a mobile app after launch?",
          answer:
            "Yes. Mobile app development at Yaa Creations is end to end, from concept to app store launch, followed by ongoing support with continuous improvement and updates. The same team has shipped its own mobile products, including YaaConnect, DocMotez and TurfyLock.",
        },
      ],
    },
  },
  {
    slug: "web-application-development",
    title: "Web application Development",
    description:
      "We craft responsive, secure, and scalable web applications that serve as powerful digital platforms for your business. Our web solutions combine elegant design, advanced functionality, and seamless user interfaces to create digital experiences that captivate and convert.",
    page: p.webApp,
    updatedAt: "2026-12-20",
    seo: {
      title: "Web Application Development Company in India",
      h1: "Web Application Development Services",
      description:
        "Web application development company in India building custom web apps, enterprise platforms, e-commerce stores and SaaS products that are secure and scalable.",
      keywords: [
        "web application development company in India",
        "web application development services",
        "custom web application development",
        "SaaS development company",
        "e-commerce web application development",
        "enterprise web platform development",
      ],
      answer:
        "Yaa Creations builds custom web applications, enterprise web platforms with real-time dashboards, e-commerce stores with payment gateway integration, and multi-tenant SaaS products. Projects follow six stages: discovery and consultation, design and prototyping, agile development, rigorous testing, deployment and integration, and ongoing support.",
      faqs: [
        {
          question: "What types of web applications does Yaa Creations develop?",
          answer:
            "Yaa Creations develops four types of web application: custom web apps engineered to your business requirements, enterprise web platforms with integrations and real-time dashboards, e-commerce applications with custom online stores and payment gateways, and SaaS products with multi-tenant architecture and subscription management.",
        },
        {
          question: "Does Yaa Creations build SaaS products?",
          answer:
            "Yes. Yaa Creations builds Software as a Service products with multi-tenant, cloud-based architectures, subscription management for flexible billing and user management, and reliable, secure high-performance infrastructure.",
        },
        {
          question: "How does Yaa Creations keep web applications secure?",
          answer:
            "Security is part of every web application project at Yaa Creations: advanced security protocols, GDPR compliance, data protection standards and regular security audits. Each release also goes through a security vulnerability assessment during the testing stage.",
        },
      ],
    },
  },
  {
    slug: "ui-ux-design",
    title: "UX/UI Design",
    description:
      "User experience is at the heart of everything we create. Our design team develops intuitive, visually stunning interfaces that not only look remarkable but also provide an exceptional user journey . We focus on creating designs that are both aesthetically pleasing and functionally superior.",
    page: p.uiUx,
    updatedAt: "2026-12-20",
    seo: {
      title: "UI/UX Design Services Company in India",
      h1: "UI/UX Design Services",
      description:
        "UI/UX design services from Yaa Creations: user research, journey mapping, wireframes, interactive prototypes and design systems for web and mobile products.",
      keywords: [
        "UI/UX design services",
        "UI UX design company in India",
        "user experience design services",
        "user interface design",
        "product design strategy",
        "design system development",
      ],
      answer:
        "Yaa Creations provides UI/UX design services in three areas: user experience design (user research, personas, journey mapping, usability testing), user interface design (visual design, responsive layouts, design systems, accessibility) and product design strategy. Deliverables include wireframes, interactive prototypes, high-fidelity designs and design specifications.",
      faqs: [
        {
          question: "What UI/UX design services does Yaa Creations offer?",
          answer:
            "Yaa Creations offers user experience design, covering user research, journey mapping, interaction design and usability testing; user interface design, covering visual design, responsive design, design systems, prototyping and accessibility; and product design strategy, covering conceptualization, design sprints and competitive analysis.",
        },
        {
          question: "What deliverables come with a UI/UX design project?",
          answer:
            "A UI/UX design project with Yaa Creations delivers user research reports, persona documentation, user journey maps, wireframes, interactive prototypes, high-fidelity designs, a design system and design specification documents for developers.",
        },
        {
          question: "What is the UI/UX design process at Yaa Creations?",
          answer:
            "The design process has four stages: discovery and research with stakeholder interviews and user research; strategy and conceptualization with personas and journey maps; design and prototyping with information architecture, wireframes and visual design; and validation and iteration through usability testing and user feedback.",
        },
      ],
    },
  },
  {
    slug: "maintenance-and-support",
    title: "Maintenance and Support",
    description:
      "Keep your systems, websites, and applications up-to-date with the latest features and security patches. Enhance the speed and reliability of your digital assets to ensure peak performance. Rapid resolution of any issues to minimize downtime. 24/7 monitoring to identify and address potential problems before they impact your business.",
    page: p.maintenance,
    updatedAt: "2026-12-20",
    seo: {
      title: "Software Maintenance & Support Services",
      h1: "Software Maintenance & Support Services",
      description:
        "Software maintenance and support services: 24/7 monitoring, security patches, version upgrades and technical support for your applications and websites.",
      keywords: [
        "software maintenance and support services",
        "application maintenance services",
        "application support and maintenance",
        "software support company in India",
        "patch management services",
        "24/7 system monitoring",
      ],
      answer:
        "Yaa Creations provides software maintenance and support services covering four areas: system maintenance with 24/7 health monitoring, technical support by phone, email and live chat, software update and patch management, and cybersecurity maintenance. The goal is less downtime, continuous security and a longer life for your existing technology.",
      faqs: [
        {
          question: "What is included in software maintenance and support from Yaa Creations?",
          answer:
            "It includes comprehensive system maintenance with proactive monitoring and regular health checks, technical support from a dedicated team, software update and patch management with version upgrades and compatibility checks, and cybersecurity maintenance with threat detection, security audits and vulnerability assessments.",
        },
        {
          question: "Does Yaa Creations offer 24/7 monitoring?",
          answer:
            "Yes. System maintenance at Yaa Creations includes proactive monitoring with 24/7 system health tracking, real-time tracking and automated alerts, so issues are detected early and resolved before they disrupt your business.",
        },
        {
          question: "How does the maintenance and support process work?",
          answer:
            "It starts with an initial system assessment: a technology audit, vulnerability check and performance baseline. Yaa Creations then sets a customized maintenance strategy, monitors continuously, resolves problems proactively and sends periodic reports with performance analytics and recommendations. Support is available by phone, email and live chat.",
        },
      ],
    },
  },
  {
    slug: "staff-augmentation",
    title: "Staff Augmentation",
    description:
      "We offer flexible staffing solutions that allow you to scale your team quickly and efficiently. Our pool of top-tier software development talent can seamlessly integrate with your existing teams, providing the expertise you need precisely.",
    page: p.staff,
    updatedAt: "2026-12-20",
    seo: {
      title: "IT Staff Augmentation Services in India",
      h1: "IT Staff Augmentation Services",
      description:
        "IT staff augmentation services in India: hire dedicated developers, designers, QA and DevOps engineers who join your team, vetted by Yaa Creations.",
      keywords: [
        "IT staff augmentation services",
        "staff augmentation company in India",
        "hire dedicated developers in India",
        "hire remote developers",
        "offshore development team",
        "dedicated development team",
      ],
      answer:
        "Yaa Creations provides IT staff augmentation: vetted software developers, UX/UI designers, QA testers, cloud engineers and data specialists who integrate into your existing team. Engagements are flexible and scale with your project, and every professional passes a skill assessment and cultural matching before joining.",
      faqs: [
        {
          question: "What is IT staff augmentation?",
          answer:
            "IT staff augmentation means adding external developers, designers or testers to your in-house team for as long as a project needs them, without the overhead of full-time hiring. Yaa Creations supplies professionals matched to your skills and culture, and scales the team up or down with your project.",
        },
        {
          question: "Which roles can I hire through Yaa Creations?",
          answer:
            "You can hire full-stack, frontend, backend and mobile app developers, DevOps engineers, UX/UI and product designers, manual and automation QA testers, cloud architects and engineers, system administrators, data scientists, machine learning engineers and business intelligence analysts.",
        },
        {
          question: "How does Yaa Creations select augmented staff?",
          answer:
            "Selection has three parts: a comprehensive skill assessment with a technical evaluation, portfolio review and communication check; cultural matching against your organization and team; and continuous performance monitoring through regular reviews and client satisfaction measurement.",
        },
      ],
    },
  },
  {
    slug: "ai-ml-development",
    title: "AI & Machine Learning Development",
    description:
      "At Yaa Creations we help businesses harness the transformative potential of Artificial Intelligence and Machine Learning. Our end-to-end AI/ML development services empower you to make smarter decisions, automate complex processes, enhance customer experience, and gain a competitive edge.",
    page: p.aiMl,
    updatedAt: "2026-12-20",
    seo: {
      title: "AI & ML Development Services in India",
      h1: "AI & ML Development Services",
      description:
        "AI and ML development services: custom AI solutions, machine learning models, NLP chatbots, computer vision, predictive analytics, LLM apps and AI agents.",
      keywords: [
        "AI ML development services",
        "AI development company in India",
        "machine learning development company",
        "generative AI development services",
        "AI agent development",
        "LLM application development",
      ],
      answer:
        "Yaa Creations provides end-to-end AI and machine learning development: custom AI solutions, machine learning models, natural language processing, computer vision, predictive analytics, and AI integration and deployment. The team builds LLM-based web products and AI agents with tools such as OpenAI, LangChain, Llama and TensorFlow.",
      faqs: [
        {
          question: "What AI and ML development services does Yaa Creations offer?",
          answer:
            "Yaa Creations offers custom AI solutions such as smart assistants, fraud detection and predictive modeling; supervised, unsupervised and reinforcement learning models; natural language processing for chatbots, translation and sentiment analysis; computer vision for facial recognition and object detection; predictive analytics; and AI integration and deployment.",
        },
        {
          question: "Which AI tools and frameworks does Yaa Creations work with?",
          answer:
            "The team works with OpenAI and ChatGPT, Gemini, Copilot, LangChain, Ollama, Llama, Meta AI and TensorFlow, along with Snowflake, Databricks and Alteryx for data. AI products are built with tools such as FastAPI, Apache Kafka, MongoDB and Docker on AWS or Google Cloud.",
        },
        {
          question: "Can Yaa Creations build AI agents and LLM applications?",
          answer:
            "Yes. Yaa Creations builds AI agents and AI-based web products on custom LLM models, using Llama, LiteLLM, LangChain and OpenAI, deployed with Docker on AWS or Google Cloud. You can also hire a project-specific AI/ML team from Yaa Creations.",
        },
      ],
    },
  },
];

/** Every service FAQ, for llms-full.txt. */
export const serviceFaqs: Faq[] = services.flatMap((s) => s.seo.faqs);

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
