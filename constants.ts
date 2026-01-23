
import { ExperienceItem, SkillCategory, Education } from './types';

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'career-break',
    company: 'Professional Development',
    role: 'Career Break & Upskilling (Toronto, Canada)',
    period: 'Aug 2023 – Apr 2025',
    description: 'Relocated to Canada and completed formal technical training to deepen expertise in Business Analysis and Software Development, aligning with local industry practices.',
    achievements: [
      'Completed a Diploma in Computer Programming at Conestoga College, gaining hands-on experience with SDLC and Agile methodologies, effectively simulating Product Owner and Scrum Master roles in academic projects.',
      'Deepened expertise in C#, Python, Java, JavaScript, and SQL for data support and technical analysis.',
      'Enhanced Business Analysis capabilities through a stronger technical foundation, bridging the gap between stakeholders and development teams.'
    ]
  },
  {
    id: 'iwpr-pm',
    company: 'Institute for War & Peace Reporting (IWPR)',
    role: 'Digital Project Manager & Business Analyst',
    period: 'Aug 2021 – Apr 2023',
    description: 'International nonprofit supporting independent media across conflict-affected regions through digital tools and training. Focused on SaaS adoption and Digital Transformation. Acted as Product Owner and Scrum Master for key digital initiatives (Toronto-based/remote).',
    achievements: [
      'Led cross-functional Agile teams and vendor partners to deliver digital initiatives and B2B-style solutions on time and within budget across 10 regional projects.',
      'Facilitated quarterly planning sessions with multicultural stakeholders to align on product roadmaps, requirements gathering, and risk mitigation.',
      'Implemented Jira and Asana tracking systems for better Stakeholder Management, reducing missed deadlines by 25%.',
      'Identified and escalated project risks early, reducing escalation issues by 40%.',
      'Managed project budgets maintaining costs within 5% of forecasted totals.'
    ]
  },
  {
    id: 'blm-pm',
    company: 'Business Luxury Media',
    role: 'Digital Project Manager & Business Analyst',
    period: 'Aug 2019 – Feb 2021',
    description: 'Managed multi-platform strategies and Digital Transformation initiatives for high-end brands in fashion, travel, and lifestyle niches.',
    achievements: [
      'Managed cross-functional creative, editorial, and marketing teams for multi-platform campaigns (SaaS tools, Social Media, Web).',
      'Implemented standardized content approval workflows and process mapping, reducing asset turnaround times by 20%.',
      'Created KPI-driven reports using Business Analysis techniques that optimized ROI by 15%.',
      'Analyzed market trends and customer requirements to maintain leading brand presence in luxury lifestyle segments.'
    ]
  },
  {
    id: 'iwpr-consultant',
    company: 'Institute for War & Peace Reporting (IWPR)',
    role: 'Social Media Strategy Consultant',
    period: 'Jun 2019 – Oct 2019',
    description: 'Strategic assessment and reporting for independent media outlets, focusing on Digital Transformation and Audience Engagement.',
    achievements: [
      'Assessed performance gaps across six media outlets, producing recommendations (Gap Analysis) that improved engagement by 20%.',
      'Designed customized KPI frameworks and reporting templates for data-driven insights and better Stakeholder reporting.',
      'Facilitated workshops to drive adoption of new digital tools and processes (Change Management).'
    ]
  },
  {
    id: 'huffpost',
    company: 'HuffPost',
    role: 'Senior Social Media Strategist',
    period: 'Mar 2018 – Mar 2019',
    description: 'Regional edition of the global news platform focusing on social issues and lifestyle. Strategy and Content Management.',
    achievements: [
      'Redesigned social media strategy, increasing monthly reach by 30% through data analysis and audience segmentation.',
      'Supervised a cross-functional content calendar, reducing last-minute posting by 40%.',
      'Implemented regular reporting routines to support data-driven editorial decisions and stakeholder updates.',
      'Planned and executed real-time campaigns for breaking news events.'
    ]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: 'Project & Workflow',
    skills: ['Asana', 'Jira', 'Trello', 'Notion', 'Microsoft Project', 'Agile (SCRUM)', 'Kanban', 'Stakeholder Management', 'Risk Management']
  },
  {
    category: 'Business Analysis',
    skills: ['Requirements Gathering', 'Process Mapping', 'User Stories', 'Gap Analysis', 'UAT Coordination', 'B2B SaaS']
  },
  {
    category: 'Data & Analytics',
    skills: ['Google Looker Studio', 'Google Sheets', 'Excel', 'Power BI', 'Tableau', 'Google Analytics', 'KPI Tracking']
  },
  {
    category: 'Technical Foundation',
    skills: ['JavaScript', 'HTML/CSS', 'SQL', 'C#', 'Python', 'WordPress', 'Moodle', 'Shopify', 'SDLC']
  },
  {
    category: 'Cloud & Collaboration',
    skills: ['AWS', 'Azure (Basics)', 'Slack', 'Teams', 'SharePoint', 'Google Workspace']
  },
  {
    category: 'Customer Success',
    skills: ['Salesforce', 'HubSpot', 'Zendesk', 'Client Onboarding', 'Churn Reduction']
  }
];

export const EDUCATION: Education[] = [
  {
    degree: 'Diploma in Computer Programming',
    school: 'Conestoga College',
    location: 'Waterloo, ON',
    period: 'Sep 2023 – Apr 2025'
  },
  {
    degree: 'Bachelor\'s in Industrial Engineering',
    school: 'Universidad Iberoamericana',
    location: 'Mexico City',
    period: '2002 – 2006'
  }
];


