export const CREDENTIAL_TYPES = {
  academic: "Titulación académica",
  professional: "Certificación profesional",
  course: "Curso",
  technical: "Formación técnica",
} as const;

export const KNOWLEDGE_AREAS = {
  software: "Desarrollo de software",
  cybersecurity: "Ciberseguridad",
  networks: "Redes",
  "industrial-electronics": "Electrónica industrial",
  "artificial-intelligence": "Inteligencia artificial",
  "technical-support": "Soporte técnico",
  data: "Datos",
  "civil-works": "Obras civiles",
} as const;

export type CredentialType = keyof typeof CREDENTIAL_TYPES;
export type KnowledgeArea = keyof typeof KNOWLEDGE_AREAS;

export interface Certification {
  /** Formato EMISOR-AAAA-NNN. Es también el nombre del PDF y la ruta /credencial/:credentialId. */
  credentialId: string;

  name: string;
  /** Quién expide la credencial (SENA, Google, Cisco...). Alimenta el filtro "Institución". */
  issuer: string;
  /** Plataforma donde se cursó, si es distinta al emisor (Coursera, Platzi...). */
  platform?: string;

  type: CredentialType;
  areas: KnowledgeArea[];

  year: number;
  /** 1-12, opcional; desempata el orden dentro del mismo año. */
  month?: number;

  tags: string[];
  icon: string;
}