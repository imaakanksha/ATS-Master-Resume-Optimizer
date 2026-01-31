
export interface Experience {
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface ResumeData {
  name: string;
  contact: {
    location: string;
    phone: string;
    email: string;
    linkedin: string;
  };
  summary: string;
  competencies: string[];
  certifications: string[];
  tools: string[];
  experience: Experience[];
  education: {
    degree: string;
    institution: string;
    year: string;
  }[];
}
