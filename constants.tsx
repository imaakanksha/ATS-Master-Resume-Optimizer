
import { ResumeData } from './types';

export const INITIAL_RESUME_DATA: ResumeData = {
  name: "RITU SHARMA",
  contact: {
    location: "Gurugram, Haryana",
    phone: "+91 9899640392",
    email: "Ritzysharma69@gmail.com",
    linkedin: "linkedin.com/in/ritusharma"
  },
  summary: "Accomplished Quality Management Leader with 10+ years of experience spearheading QMS excellence across IT, Consulting, and Medical Device sectors. Expert in CMMI V2.0 Implementation (Levels 3 & 5), ISO 13485/27001/9001, and Lean Six Sigma methodologies. Proven track record of reducing process defects by 25% and accelerating product release cycles through Agile (A-CSM) and Project Management integration. Skilled at leading high-stakes audits and driving organizational maturity for Fortune 500 clients.",
  competencies: [
    "Quality Management Systems (QMS)",
    "CMMI V2.0 Implementation & Appraisals",
    "ISO 13485:2016 Medical Devices",
    "Lean Six Sigma Green Belt",
    "Agile/Scrum Frameworks (A-CSM)",
    "Risk Management (ISO 14971)",
    "Root Cause Analysis (RCA/CAPA)",
    "Process Re-engineering & Optimization",
    "Strategic Stakeholder Engagement",
    "Regulatory Compliance & Gap Analysis",
    "Quantitative Performance Management",
    "Automated Quality Analytics"
  ],
  certifications: [
    "CMMI Associate & ATM (V2.0 Certified)",
    "Lean Six Sigma Green Belt (LSSGB)",
    "Advanced Certified Scrum Master (A-CSM)",
    "ITIL v4 Foundation Certified",
    "ISO 13485 Internal Auditor"
  ],
  tools: [
    "Jira (Admin)",
    "Confluence",
    "SAP Signavio",
    "Minitab (Statistical Analysis)",
    "Power BI & Tableau",
    "JMeter (Performance Testing)",
    "MS Project & Visio",
    "Bugzilla"
  ],
  experience: [
    {
      company: "Samsung SDS",
      location: "Gurugram, India",
      role: "Senior Quality Manager",
      period: "Sept 2024 – Present",
      highlights: [
        "Architecting comprehensive quality assurance frameworks for $50M+ international IT service portfolios, ensuring 100% SLA compliance.",
        "Pioneering 'Quality at Source' initiatives, resulting in a 15% reduction in post-production defects within the first 6 months.",
        "Facilitating Agile transformation for 5+ cross-functional teams, improving sprint velocity by 20% through optimized backlog grooming and retrospectives."
      ]
    },
    {
      company: "KPMG",
      location: "Bengaluru, India",
      role: "Assistant Manager / Quality Consultant",
      period: "Feb 2022 – Sept 2024",
      highlights: [
        "Led 3 global service lines to achieve CMMI Level 5 Maturity, utilizing quantitative project management techniques and high-maturity practices.",
        "Developed and automated 20+ Quality Gate check-lists, standardizing delivery excellence across a 500+ headcount organization.",
        "Orchestrated 40+ internal audits and pre-appraisal sessions, maintaining zero non-conformances (NCs) during external certification cycles.",
        "Designed real-time Project Health Dashboards (PHR) using Power BI, increasing stakeholder transparency and reducing reporting overhead by 30%."
      ]
    },
    {
      company: "Becton & Dickinson (BD)",
      location: "Chandigarh, India",
      role: "Quality Engineer (Medical Devices)",
      period: "Jan 2020 – Feb 2022",
      highlights: [
        "Managed software quality lifecycle for class II/III medical devices under strict FDA/ISO 13485:2016 regulatory requirements.",
        "Standardized CAPA (Corrective and Preventive Action) workflows, reducing average resolution time for quality incidents by 40%.",
        "Validated critical Design History Files (DHF) and Risk Management Files, ensuring seamless product launches in global markets."
      ]
    },
    {
      company: "RMSI",
      location: "Noida, India",
      role: "Quality Assurance Analyst",
      period: "March 2019 – Dec 2019",
      highlights: [
        "Reduced regression testing time by 25% through the implementation of modular test script design and automated execution using JMeter.",
        "Collaborated with dev teams to resolve 500+ critical bugs identified during full-lifecycle E2E testing phases.",
        "Supported CMMI Dev 1.3 Level 5 recertification through rigorous data validation and PIID preparation."
      ]
    }
  ],
  education: [
    {
      degree: "Bachelor of Technology (Electronics & Communication)",
      institution: "Kurukshetra University",
      year: "2013"
    }
  ]
};
