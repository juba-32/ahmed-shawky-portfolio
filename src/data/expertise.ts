import {
  Building2, ChartNoAxesCombined, Gauge, Globe, Handshake, Map, Network,
  Target, Truck, UserRoundCheck, UsersRound, Workflow, type LucideIcon,
} from "lucide-react";
import type { ExpertiseId } from "@/types";

export const expertise: { id: ExpertiseId; icon: LucideIcon }[] = [
  { id: "regionalSales", icon: Map },
  { id: "distribution", icon: Truck },
  { id: "keyAccount", icon: Building2 },
  { id: "businessDevelopment", icon: ChartNoAxesCombined },
  { id: "strategy", icon: Target },
  { id: "distributorNetwork", icon: Network },
  { id: "teamLeadership", icon: UsersRound },
  { id: "marketExpansion", icon: Globe },
  { id: "crm", icon: UserRoundCheck },
  { id: "negotiation", icon: Handshake },
  { id: "salesOperations", icon: Workflow },
  { id: "performance", icon: Gauge },
];
