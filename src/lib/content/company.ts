/**
 * Home, About, Founder Spotlight, Press, Global Footprint & 7 Products content for Yaa Creations.
 * Updated with verified founder story (Eswaran Arumugam), ₹1.5 Cr 2025 revenue, 7 countries, and 7 products.
 */

export const founderStory = {
  eyebrow: "Founder Spotlight · As Featured in YourStory & Moneycontrol",
  name: "Eswaran Arumugam",
  role: "Founder & CEO · Yaa Creations",
  origin: "Pallipatti Village, Rasipuram, Namakkal, Tamil Nadu",
  headline: "From a Namakkal village & 2 laptops to ₹1.5 Crore across 7 countries",
  quote:
    "Starting as a junior developer at ₹3,500 a month and returning home to Pallipatti with just ₹1 lakh and two laptops taught me one thing: talent in small towns only needs an opportunity.",
  bio: "The son of a farmer from Pallipatti near Rasipuram, Eswaran Arumugam spent nine years in Chennai's IT industry rising to Technical Lead before returning to his hometown. Overcoming early debts and pandemic setbacks, he built Yaa Creations into a thriving 26-person software company delivering ₹1.5 crore in 2025 revenue across 7 countries and 7 digital products.",
  posterImage: "/media/press/eswaran-achievement.jpg",
  avatarImage: "/media/cartoon/ceo-character.jpg",
  sourceNote: "Source: YourStory · 16 Sep 2026",
  stats: [
    { value: "₹1.5 Cr", label: "2025 Revenue", color: "#fbbf24" },
    { value: "7", label: "Countries Served", color: "#38bdf8" },
    { value: "26", label: "Software Team", color: "#34d399" },
    { value: "7", label: "Digital Products", color: "#a78bfa" },
  ],
  ticker: [
    "₹3,500 First Salary → ₹1.5 Crore 2025 Revenue",
    "Started with ₹1 Lakh, 2 Laptops & 1 Employee",
    "Pallipatti Village, Namakkal → 7 Global Countries",
    "Now a 26-Person Software Engineering Team",
    "7 Digital Products Across Healthcare, HR & Sports",
    "Overcame COVID-19 & ₹5 Lakh Early Debt",
    "Featured in YourStory & Moneycontrol",
    "9 Years IT Experience Before Bootstrapping Home",
    "100+ Projects Delivered · 95% Client Satisfaction",
  ],
  press: [
    {
      name: "Moneycontrol",
      title: "From ₹3,500 salary to ₹1.5 crore business: farmer's son built software firm with 2 laptops",
      url: "https://www.moneycontrol.com/education/from-rs-3-500-salary-to-rs-1-5-crore-business-tamil-nadu-s-farmer-s-son-quit-9-year-it-career-and-built-software-company-with-2-laptops-article-14079643.html/amp",
    },
    {
      name: "Goodreturns",
      title: "Eeswaran Arumugam & Yaa Creations: farmer's son software company success story",
      url: "https://telugu.goodreturns.in/news/eeswaran-arumugam-ya-creations-software-company-farmer-son-success-011-059871.html",
    },
    {
      name: "Dakshin News",
      title: "From two laptops to a ₹1.5 crore business in his Namakkal hometown",
      url: "https://www.dakshin.news/article/from-two-laptops-to-a-1-5-crore-business-tamil-nadu-entrepreneur-builds-software-company-in-his-hometown",
    },
    {
      name: "ReadPrism",
      title: "Building a global software company from rural Tamil Nadu",
      url: "https://www.readprism.news/story/6e896769-8be1-4eaa-b85a-1812bba44dc2",
    },
    {
      name: "DailyPinnacle",
      title: "Farmer's son builds Namakkal software firm with clients in 7 countries",
      url: "https://dailypinnacle.com/2026/11/11/farmers-son-builds-namakkal-software-firm-with-clients-in-7-countries-954641/",
    },
  ],
};

export const countriesServed = [
  { name: "India", tag: "HQ & Dev Center", color: "#2547ea" },
  { name: "Singapore", tag: "Sales & Clients", color: "#10b981" },
  { name: "Canada", tag: "Sales & Clients", color: "#f43f5e" },
  { name: "Malaysia", tag: "Global Clients", color: "#f59e0b" },
  { name: "Germany", tag: "Global Clients", color: "#0ea5e9" },
  { name: "Qatar", tag: "Global Clients", color: "#8b5cf6" },
  { name: "Sri Lanka", tag: "Global Clients", color: "#14b8a6" },
] as const;

export const home = {
  hero: {
    headline: "Custom Software Built to Scale Globally",
    text: "Rooted in Rasipuram, Namakkal and trusted across 7 countries. Our 26-member team builds custom software, AI/ML solutions, mobile & web apps, and 7 digital products that drive real business growth — delivering ₹1.5 Crore in 2025 revenue.",
    cta: { label: "Start Your Project", href: "/contact" },
  },
  aiServices: {
    title: "AI-Driven Custom Software Development Services",
    text: "At Yaa Creations, we build AI-driven custom software solutions that help businesses automate workflows, make smarter decisions, and grow efficiently.",
    cta: { label: "Build it your way", href: "/contact" },
  },
  howWeHelp: {
    title: "How Our Software Helps Businesses Grow",
    text: "At Yaa Creations, we develop custom software solutions enhanced with AI and machine learning to match specific business requirements. Our tailored software helps organizations automate workflows, gain data-driven insights, and build intelligent digital experiences that improve efficiency and support long-term business growth.",
  },
  innovation: {
    title: "Driving Digital Innovation for Business Growth",
    items: [
      "Bootstrapped from ₹1 lakh and 2 laptops to ₹1.5 Crore revenue (2025).",
      "26-member software engineering team rooted in Rasipuram, Namakkal.",
      "Delivering custom software & AI/ML solutions since 2019.",
      "Serving clients across 7 countries: India, Singapore, Canada, Malaysia, Germany, Qatar & Sri Lanka.",
      "7 software products shipped across healthcare, HR, sports & civic operations.",
      "Focused on scalable, secure & growth-driven digital solutions.",
    ],
  },
  expertise: {
    title: "Expertise You Can Rely On",
    items: [
      { name: "Custom Software Development", href: "/services/custom-software-development" },
      { name: "UI/UX Design", href: "/services/ui-ux-design" },
      { name: "Mobile App Development", href: "/services/mobile-app-development" },
      { name: "Maintenance and Support", href: "/services/maintenance-and-support" },
      { name: "Web Application Development", href: "/services/web-application-development" },
      { name: "Staff Augmentation", href: "/services/staff-augmentation" },
    ],
  },
  oneSolution: {
    title: "What’s the One Digital Solution Your Business Needs Right Now?",
    text: "Every business is different—your software should be too. At Yaa Creations, we build custom software solutions tailored to your exact business challenges, helping you automate processes and grow efficiently.",
    cta: { label: "Start With A Brief", href: "/contact" },
  },
  whyChoose: {
    title: "Why Businesses Choose Yaa Creations",
    items: [
      "Proven grit: scaled from 1 employee in a village to a 26-person global team.",
      "Skilled professionals with hands-on experience in web, mobile & AI development.",
      "Fast delivery, flexibility, and clear communication at every stage.",
      "From planning and design to deployment and ongoing support.",
      "Secure, performance-driven software trusted across 7 countries.",
      "Solutions customized to match your workflows and goals.",
    ],
  },
  achievements: {
    title: "Achievements & Milestones",
    items: [
      { text: "₹1.5 Cr 2025 Annual Revenue", highlight: "₹1.5 Cr" },
      { text: "7 Countries Served Worldwide", highlight: "7" },
      { text: "26+ Team Members in Namakkal", highlight: "26" },
      { text: "7 Digital Products Shipped", highlight: "7" },
    ],
  },
  techStack: {
    title: "Technology Stack",
    text: "At Yaa Creations, we leverage a robust and versatile technology stack to deliver innovative and scalable solutions tailored to your business needs. This comprehensive technology stack empowers us to build cutting-edge applications that are efficient, secure, and future-ready.",
    groups: [
      { group: "Frameworks", items: "React, Angular, .NET, Node.js" },
      { group: "Cloud Platforms", items: "AWS, Azure, Google Cloud" },
      { group: "Mobile Development", items: "React Native, Flutter" },
      { group: "Database Technologies", items: "MySQL, MongoDB, PostgreSQL" },
      { group: "Programming Languages", items: "Java, Python, Php, JavaScript, C#" },
    ],
  },
};

export interface ProductItem {
  name: string;
  badge: string;
  category: string;
  description: string;
  cta: string;
  url: string;
  accent: string;
  featured?: boolean;
  image?: string;
}

export const products = {
  title: "Our 7 Digital Products",
  subtitle:
    "Built in Rasipuram, Namakkal — powering healthcare, workforce automation, sports facilities, civic governance, and AI-driven business workflows.",
  items: [
    {
      name: "YaaConnect HRMS",
      badge: "AI HRMS",
      category: "BusinessApplication",
      description:
        "AI-powered HR management with face-recognition attendance, automated payroll, leave approvals, and employee self-service.",
      cta: "Request Demo",
      url: "https://yaaconnect.com/",
      accent: "#2547ea",
      featured: true,
      image: "/media/cartoon/product-hrms.jpg",
    },
    {
      name: "DocMotez Doctor",
      badge: "HealthTech",
      category: "HealthApplication",
      description:
        "Clinical platform for physicians to manage video consultations, patient records, schedules, and digital prescriptions.",
      cta: "Request Demo",
      url: "https://docmotez.com/",
      accent: "#0d9488",
      featured: true,
      image: "/media/cartoon/product-clinical.jpg",
    },
    {
      name: "DocMotez Patient",
      badge: "Telemedicine",
      category: "HealthApplication",
      description:
        "Patient health companion app for discovering doctors, booking visits, medication reminders, and accessing medical history.",
      cta: "Explore Platform",
      url: "https://docmotez.com/",
      accent: "#f43f5e",
    },
    {
      name: "YaaConnect Fr",
      badge: "Workforce App",
      category: "BusinessApplication",
      description:
        "Localized workforce & team productivity edition of the YaaConnect suite on the Apple App Store for distributed field teams.",
      cta: "View Details",
      url: "https://yaaconnect.com/",
      accent: "#0ea5e9",
    },
    {
      name: "TurfyLock",
      badge: "Sports Booking",
      category: "LifestyleApplication",
      description:
        "Mobile turf and sports facility booking platform simplifying slot discovery, instant reservations, and venue operations.",
      cta: "Learn More",
      url: "/contact",
      accent: "#10b981",
    },
    {
      name: "Civic Survey Suite",
      badge: "GovTech",
      category: "BusinessApplication",
      description:
        "Digital student survey and local-administration field-data platform built for municipal corporations and public institutions.",
      cta: "Ask About Demo",
      url: "/contact",
      accent: "#f59e0b",
    },
    {
      name: "AI Workflow Studio",
      badge: "AI Automation",
      category: "BusinessApplication",
      description:
        "Modular AI/ML automation suite streamlining business workflows, analytics dashboards, and custom enterprise integrations.",
      cta: "Build With Us",
      url: "/contact",
      accent: "#8b5cf6",
    },
  ] satisfies ProductItem[] as ProductItem[],
};

export const about = {
  title: "About Us",
  intro: {
    title: "About Yaa Creations",
    text: "Founded in 2019 by Eswaran Arumugam — the son of a farmer from Pallipatti village in Namakkal — Yaa Creations started with ₹1 lakh, two laptops, and one employee. Today we are a 26-member custom software and AI development company with ₹1.5 crore in 2025 revenue, 7 digital products, and clients across 7 countries: India, Singapore, Canada, Malaysia, Germany, Qatar, and Sri Lanka.",
  },
  industries: {
    title: "Industries We Serve",
    items: [
      { name: "Healthcare", examples: "Telemedicine, Patient Management" },
      { name: "Finance", examples: "Mobile Banking, Investment Platforms" },
      { name: "Retail", examples: "E-commerce, Customer Engagement" },
      { name: "Education", examples: "Digital Surveys, Learning Portals" },
      { name: "Logistics", examples: "Tracking, Fleet Management" },
      { name: "Sports & Lifestyle", examples: "Turf & Venue Booking Apps" },
      { name: "Real Estate", examples: "Property Listings, Virtual Tours" },
    ],
  },
  approach: {
    title: "Our Distinctive Approach",
    items: [
      "Strategic Technology Partnership",
      "Deep industry understanding",
      "Innovative problem-solving",
      "Alignment of technology with business objectives",
      "Continuous technological evolution",
    ],
  },
  team: {
    title: "Our Team",
    intro:
      "Our 26-person team blends hometown dedication from Rasipuram, Namakkal with world-class engineering delivery across 7 countries.",
    roles: [
      "Experienced Software Engineers",
      "Creative UX/UI Designers",
      "Cloud and Infrastructure Experts",
      "Quality Assurance Specialists",
      "Project Management Professionals",
      "Strategic Business Analysts",
    ],
    outro:
      "Each team member is carefully selected not just for their technical skills, but for their passion for solving complex problems and driving real-world impact.",
  },
  whyChoose: {
    title: "Why Choose Yaa Creations",
    items: [
      { title: "Proven Track Record", text: "₹1.5 Cr 2025 revenue & 100+ deliveries" },
      { title: "Global Footprint", text: "Trusted by clients in 7 countries" },
      { title: "Product Mindset", text: "7 digital products built in-house" },
      { title: "Resilient Team", text: "26 specialists growing from Namakkal" },
    ],
  },
  values: [
    {
      title: "Our Vision",
      text: "To be the premier technology partner proving that global, intelligent digital innovation can thrive from any hometown in India.",
    },
    {
      title: "Our Mission",
      text: "Our mission is to deliver exceptional software development services and products that turn complex business challenges into seamless digital growth.",
    },
    {
      title: "Global Perspective",
      text: "Rooted in Rasipuram, Namakkal — delivering with global engineering standards across India, Singapore, Canada, Malaysia, Germany, Qatar, and Sri Lanka.",
    },
    {
      title: "Commitment to Excellence",
      text: "At Yaa Creations, we don’t just develop software — we create opportunities, empower hometown talent, and engineer lasting competitive advantages.",
    },
  ],
};

export const footer = {
  tagline:
    "Founded by Eswaran Arumugam in Rasipuram, Namakkal — building AI-driven custom software & 7 digital products for clients across 7 countries.",
  copyright: "© 2026 Yaa Creations - Custom Software Development Company. All rights reserved.",
  links: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
  ],
  connect: ["Mobile :+91- 9080185828", "info@yaacreations.com", "hr@yaacreations.com"],
  gallery: [
    { src: "/gallery/photo-21.jpg", alt: "Yaa Creations Anniversary Celebration" },
    { src: "/gallery/photo-22.jpg", alt: "Yaa Creations Team" },
    { src: "/gallery/photo-08.jpg", alt: "Yaa Creations Team lunch" },
    { src: "/gallery/photo-27.jpg", alt: "Yaa Creations Team Lunch" },
  ],
};
