export type SectionId = "home" | "about" | "experience" | "expertise" | "education" | "contact";

export type CareerStage = "leadership" | "fieldSales" | "legal";

export type PositionId =
  | "regionalManager"
  | "deltaDistributors"
  | "keyAccounts"
  | "salesSupervisor"
  | "largeSales"
  | "retailSales"
  | "freelanceLawyer";

export type CompanyId = "alKhair" | "aymanEffendi";

export interface Company {
  id: CompanyId;
  /** Path under /public. Replace the placeholder with the real logo. */
  logo: string;
}

export interface Position {
  id: PositionId;
  start: number;
  /** null means the position is current. */
  end: number | null;
  stage: CareerStage;
  /**
   * A company id, "unconfirmed" (shows "Company details to be updated"),
   * or null when no employer applies (freelance work).
   */
  company: CompanyId | "unconfirmed" | null;
}

export type ExpertiseId =
  | "regionalSales"
  | "distribution"
  | "keyAccount"
  | "businessDevelopment"
  | "strategy"
  | "distributorNetwork"
  | "teamLeadership"
  | "marketExpansion"
  | "crm"
  | "negotiation"
  | "salesOperations"
  | "performance";

export interface PersonalInfo {
  linkedin: string;
  /** Leave empty until confirmed. */
  email: string;
  /** Leave empty until confirmed. International format, e.g. +20 1X XXXX XXXX */
  phone: string;
  /** International format. Leave empty to hide WhatsApp. */
  whatsapp: string;
  portrait: { src: string; width: number; height: number };
  experienceYears: number;
  leadershipPositions: number;
  careerStages: number;
  graduationYear: number;
}
