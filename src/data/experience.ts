import type { CareerStage, Company, CompanyId, Position } from "@/types";

export const companies: Record<CompanyId, Company> = {
  alKhair: { id: "alKhair", logo: "/images/logo-al-khair.svg" },
  aymanEffendi: { id: "aymanEffendi", logo: "/images/logo-ayman-effendi.svg" },
};

export const positions: Position[] = [
  { id: "regionalManager", start: 2026, end: null, stage: "leadership", company: "alKhair" },
  { id: "deltaDistributors", start: 2023, end: 2026, stage: "leadership", company: "aymanEffendi" },
  { id: "keyAccounts", start: 2020, end: 2023, stage: "leadership", company: "aymanEffendi" },
  { id: "salesSupervisor", start: 2013, end: 2020, stage: "leadership", company: "aymanEffendi" },
  { id: "largeSales", start: 2011, end: 2013, stage: "fieldSales", company: "aymanEffendi" },
  { id: "retailSales", start: 2009, end: 2011, stage: "fieldSales", company: "aymanEffendi" },
  { id: "freelanceLawyer", start: 2006, end: 2009, stage: "legal", company: null },
];

export const stages: { id: CareerStage; start: number; end: number | null }[] = [
  { id: "legal", start: 2006, end: 2009 },
  { id: "fieldSales", start: 2009, end: 2013 },
  { id: "leadership", start: 2013, end: null },
];
