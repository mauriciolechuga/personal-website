import { ExperienceItem, SkillCategory, Education } from "./types";

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "ecommerce-assistant",
    company: "Best Access Doors",
    role: "E-commerce Assistant",
    period: "Feb 2026 – Present",
    focusArea: "Digital Product & E-Commerce",
    description:
      "Manufacturer and distributor of access doors, panels, and vents, operating a portfolio of eCommerce storefronts across the US and Canada.",
    achievements: [
      "Built and maintain an automated QA test suite (Cypress) covering all 10 BigCommerce storefronts, running 2,500+ tests per full pass with a custom browser-based dashboard for team-wide visibility into launch readiness.",
      "Led in-depth Microsoft Clarity session analysis across the storefront portfolio, uncovering silent form-validation failures, layout-shift issues, and rage/dead-click patterns driving cart and checkout abandonment; presented findings in recurring cross-team huddles.",
      "Designed and configured an A/B test on the flagship storefront's checkout flow using Zoho PageSense, including verified event tracking, high-accuracy statistical settings, and revenue attribution.",
      "Own product data integrity across the storefront portfolio — SKU records, pricing, bulk uploads — and authored SOPs for pricing logic and product data migration validation.",
      "Extracted and structured vendor pricing and product data from multiple manufacturers to support catalog accuracy and migration projects.",
    ],
  },
  {
    id: "career-break",
    company: "Professional Development",
    role: "Career Break & Upskilling",
    period: "Sep 2023 – Apr 2025",
    focusArea: "Technical Upskilling",
    description:
      "Moved to Canada to strengthen technical skills and start a programming career; graduated from Conestoga College's Computer Programming program in April 2025, then spent the following months in a focused technical job search before joining Best Access Doors in February 2026.",
    achievements: [
      "Completed a Diploma in Computer Programming at Conestoga College, gaining hands-on experience with SDLC and Agile methodologies, effectively simulating Product Owner and Scrum Master roles in academic projects.",
      "Deepened expertise in C#, Python, Java, JavaScript, and SQL for data support and technical analysis.",
      "Enhanced Business Analysis capabilities through a stronger technical foundation, bridging the gap between stakeholders and development teams.",
    ],
  },
  {
    id: "iwpr-pm",
    company: "Institute for War & Peace Reporting (IWPR)",
    role: "Digital Project Manager",
    period: "Aug 2021 – Apr 2023",
    focusArea: "Digital Program Management",
    description:
      "International nonprofit supporting independent media and civil society through training, digital tools, and project-based collaboration across conflict-affected regions (London-based/remote).",
    achievements: [
      "Collaborated with multicultural teams across LATAM and the Caribbean to improve their social media presence; trained partners on identifying and tracking meaningful KPIs, resulting in a 40% average increase in data-driven content adjustments.",
      "Built dynamic dashboards in Google Sheets and Looker Studio to improve data visibility and support strategic decisions across 10 regional teams.",
      "Audited and refined both internal and clients' social media strategies, leading to a consistent engagement increase month-over-month of 20% across all client channels.",
      "Designed and led a 4-week client workshop focused on social media best practices, workflow optimization, and resource use, achieving a 60% improvement in client-reported efficiency.",
      "Conducted performance assessments post-training to refine the learning experience, increasing client satisfaction and knowledge retention by 50%.",
      "Supported the end-to-end design, development, and launch of websites and landing pages for multiple clients, enhancing online presence and lead generation by 15%.",
      "Implemented and maintained a Moodle-based online school for journalists across LATAM and the Caribbean, delivering courses on online safety, digital tools, and multimedia production.",
      "Maintained clear documentation and timelines for cross-functional projects, helping align stakeholders and meet deadlines across regional initiatives.",
      "Led planning and execution of launch campaigns for various client products, from concept to delivery, contributing to 20% growth in reach and conversions.",
    ],
  },
  {
    id: "blm-pm",
    company: "Business Luxury Media",
    role: "Digital Marketing Project Manager",
    period: "Aug 2019 – Feb 2021",
    focusArea: "Digital Marketing & Media",
    description:
      "Digital media company focused on luxury lifestyle content, managing multi-platform strategies for fashion, travel, and high-end brands.",
    achievements: [
      "Led the development and execution of a multi-platform social media strategy (Instagram, Facebook, Pinterest, Twitter) tailored to the luxury lifestyle niche; coordinated with editorial, design, and marketing teams, resulting in 25% follower growth and a 15% increase in engagement over 6 months.",
      "Managed the end-to-end content production workflow, including content planning, briefing, scheduling, and quality control, ensuring consistent alignment with brand tone and visual identity; boosted audience retention and attracted a more targeted, high-end demographic.",
      "Designed and maintained a content calendar in coordination with editorial and campaign timelines, enabling better cross-department collaboration and improving on-time content delivery by 30%.",
      "Oversaw social media reporting and analytics reviews, translating insights into actionable recommendations that optimized content performance and informed leadership decisions; contributed to a 20% increase in click-throughs to long-form editorial content.",
      "Launched community engagement initiatives and moderated high-profile digital conversations, strengthening audience trust and elevating the brand's reputation as a go-to authority in luxury fashion, travel, and culture.",
      "Conducted ongoing competitive analysis and trend monitoring, allowing the brand to stay agile in the fast-evolving digital luxury space; proposed timely campaign pivots that capitalized on emerging trends and industry moments.",
    ],
  },
  {
    id: "iwpr-consultant",
    company: "Institute for War & Peace Reporting (IWPR)",
    role: "Social Media Strategy Consultant",
    period: "Jun 2019 – Oct 2019",
    focusArea: "Media Strategy Consulting",
    description:
      "Strategic assessment and reporting for independent media outlets, focusing on Digital Transformation and Audience Engagement.",
    achievements: [
      "Assessed the social media performance of six independent Cuban media outlets, each with different editorial focuses, to identify strategic gaps in content planning, audience targeting, and use of metrics.",
      "Delivered tailored feedback and actionable recommendations for each outlet, guiding them to define realistic objectives, choose meaningful KPIs, and optimize their content strategies based on platform behaviour and editorial goals.",
      "Conducted 1:1 sessions and follow-up reports, equipping teams with practical steps to improve engagement and reach; several outlets implemented changes within weeks, leading to noticeable improvements in consistency and audience interaction.",
    ],
  },
  {
    id: "huffpost",
    company: "HuffPost México",
    role: "Senior Social Media Strategist",
    period: "Mar 2018 – Mar 2019",
    focusArea: "Editorial & Social Strategy",
    description:
      "Regional edition of the global news platform focusing on social issues and lifestyle. Strategy and Content Management.",
    achievements: [
      "Spearheaded the redesign of HuffPost Mexico's social media strategy across Facebook, Twitter, and Instagram to boost reach and engagement; coordinated with editorial, video, and audience teams, resulting in a 30% growth in monthly reach and a more consistent brand voice across platforms.",
      "Led the planning and rollout of time-sensitive social media campaigns for breaking news, investigative features, and trending topics, improving response time and increasing user interactions during peak traffic events.",
      "Managed a cross-functional content calendar, aligning newsroom priorities with social media opportunities and streamlining internal approvals, which reduced last-minute posting and increased content output by 55 posts/week.",
      "Collaborated with analytics and editorial teams to define meaningful KPIs for social performance, implementing regular reporting routines that informed daily editorial meetings and supported data-driven content decisions.",
      "Identified and acted on underperforming content types using native insights and audience data, resulting in a strategic shift toward more visual and mobile-friendly formats that lifted engagement by 20%.",
      "Maintained strong coordination with the global HuffPost social media team, ensuring local strategies aligned with international standards while staying relevant to the Mexican audience.",
    ],
  },
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Technical Foundation",
    skills: [
      "JavaScript",
      "HTML/CSS",
      "SQL",
      "Cypress",
      "QA Automation",
      "WordPress",
      "BigCommerce",
    ],
  },
  {
    category: "Project & Workflow",
    skills: [
      "Asana",
      "Trello",
      "Notion",
      "Agile (SCRUM)",
      "Stakeholder Management",
      "Risk Management",
    ],
  },
  {
    category: "Business Analysis",
    skills: [
      "Requirements Gathering",
      "UAT Coordination",
      "SOP Development",
      "Process Mapping",
      "Data Analysis",
      "KPI Definition",
      "Reporting & Dashboards",
    ],
  },
  {
    category: "Data & Analytics",
    skills: [
      "Google Looker Studio",
      "Google Sheets",
      "Excel",
      "Google Analytics",
      "Microsoft Clarity",
      "Zoho PageSense",
      "KPI Tracking",
    ],
  },
  {
    category: "Cloud & Collaboration",
    skills: ["Slack", "Teams", "SharePoint", "Google Workspace"],
  },
  {
    category: "Customer Success",
    skills: [
      "HubSpot",
      "Client Onboarding",
      "Client Relationship Management",
      "Training & Enablement",
    ],
  },
];

export const EDUCATION: Education[] = [
  {
    degree: "Diploma in Computer Programming",
    school: "Conestoga College",
    location: "Waterloo, ON",
    period: "Sep 2023 – Apr 2025",
  },
  {
    degree: "Bachelor's in Industrial Engineering",
    school: "Universidad Iberoamericana",
    location: "Mexico City",
    period: "2002 – 2006",
  },
];
