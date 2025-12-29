
import { ExperienceItem, SkillCategory, Education } from './types';

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'career-break',
    company: 'Professional Development',
    role: 'Career Break & Upskilling',
    period: 'Aug 2023 – Apr 2025',
    description: 'Relocated to Canada and completed formal technical training to deepen expertise and align with local industry practices.',
    achievements: [
      'Completed a Diploma in Computer Programming at Conestoga College.',
      'Deepened expertise in C#, Python, Java, JavaScript, and database management.',
      'Enhanced Business Analysis effectiveness through a stronger technical foundation.'
    ]
  },
  {
    id: 'iwpr-pm',
    company: 'Institute for War & Peace Reporting (IWPR)',
    role: 'Digital Project Manager',
    period: 'Aug 2021 – Apr 2023',
    description: 'International nonprofit supporting independent media across conflict-affected regions through digital tools and training.',
    achievements: [
      'Led cross-functional Agile teams and vendor partners to deliver digital initiatives on time and within budget across 10 regional projects.',
      'Facilitated quarterly planning sessions with multicultural stakeholders to align on product roadmaps and risk mitigation.',
      'Implemented Jira and Asana tracking systems, reducing missed deadlines by 25%.',
      'Identified and escalated project risks early, reducing escalation issues by 40%.',
      'Managed project budgets maintaining costs within 5% of forecasted totals.'
    ]
  },
  {
    id: 'blm-pm',
    company: 'Business Luxury Media',
    role: 'Digital Marketing Project Manager',
    period: 'Aug 2019 – Feb 2021',
    description: 'Managed multi-platform strategies for high-end brands in fashion, travel, and lifestyle niches.',
    achievements: [
      'Managed cross-functional creative, editorial, and marketing teams for multi-platform campaigns (Instagram, Facebook, etc.).',
      'Implemented standardized content approval workflows, reducing asset turnaround times by 20%.',
      'Created KPI-driven reports that optimized ROI by 15%.',
      'Analyzed market trends to maintain leading brand presence in luxury lifestyle segments.'
    ]
  },
  {
    id: 'iwpr-consultant',
    company: 'Institute for War & Peace Reporting (IWPR)',
    role: 'Social Media Strategy Consultant',
    period: 'Jun 2019 – Oct 2019',
    description: 'Strategic assessment and reporting for independent media outlets.',
    achievements: [
      'Assessed performance gaps across six media outlets, producing recommendations that improved engagement by 20%.',
      'Designed customized KPI frameworks and reporting templates for data-driven insights.',
      'Facilitated workshops to drive adoption of new digital tools and processes.'
    ]
  },
  {
    id: 'huffpost',
    company: 'HuffPost',
    role: 'Senior Social Media Strategist',
    period: 'Mar 2018 – Mar 2019',
    description: 'Regional edition of the global news platform focusing on social issues and lifestyle.',
    achievements: [
      'Redesigned social media strategy, increasing monthly reach by 30%.',
      'Supervised a cross-functional content calendar, reducing last-minute posting by 40%.',
      'Implemented regular reporting routines to support data-driven editorial decisions.',
      'Planned and executed real-time campaigns for breaking news events.'
    ]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: 'Project & Workflow',
    skills: ['Asana', 'Jira', 'Trello', 'Notion', 'Microsoft Project', 'Agile (SCRUM)', 'Kanban']
  },
  {
    category: 'Data & Analytics',
    skills: ['Google Looker Studio', 'Google Sheets', 'Excel', 'Power BI', 'Tableau', 'Google Analytics']
  },
  {
    category: 'Technical Foundation',
    skills: ['JavaScript', 'HTML/CSS', 'SQL', 'C#', 'Python', 'WordPress', 'Moodle', 'Shopify']
  },
  {
    category: 'Cloud & Collaboration',
    skills: ['AWS', 'Azure (Basics)', 'Slack', 'Teams', 'SharePoint', 'Google Workspace']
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
