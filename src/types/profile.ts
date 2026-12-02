export interface LinkItem {
  label: string;
  href: string;
  display?: string;
  external?: boolean;
}

export interface CoreStrength {
  title: string;
  summary: string;
}

export interface SkillItem {
  name: string;
  icon: string;
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface EducationItem {
  institution: string;
  program: string;
  period: string;
  details: string[];
  needsConfirmation?: boolean;
}

export interface CertificationItem {
  name: string;
  /** 자격증은 기관명을 쓰지 않는다 */
  issuer?: string;
  date: string;
  needsConfirmation?: boolean;
}

export interface ProfileData {
  name: string;
  englishName: string;
  handle: string;
  role: string;
  tagline: string;
  email: string;
  phone: string;
  links: LinkItem[];
  coreStrengths: CoreStrength[];
  skills: SkillGroup[];
  education: EducationItem[];
  certifications: CertificationItem[];
  awards: CertificationItem[];
  activities: CertificationItem[];
  footerNote: string;
}
