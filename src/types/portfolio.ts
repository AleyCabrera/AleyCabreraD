// src/types/portfolio.ts
export interface Project {
    id: string;
    category: "real" | "personal" | "academico";
    status: string;
    title: string;
    description: string;
    tags: string[];
    href: string;
    cta: string;
    image: string;
    imageAlt?: string;
}

export interface ExperienceItem {
    date: string;
    role: string;
    company: string;
    description: string;
}

export interface SkillGroup {
    category: string;
    items: string[];
}

export interface EducationItem {
    date: string;
    title: string;
    institution: string;
    detail?: string;
}

export interface CertificationItem {
    id: string;
    title: string;
    issuer: string;
    platform?: string;
    date?: string;
    credentialUrl?: string;
    credentialId?: string;
    description?: string;
}