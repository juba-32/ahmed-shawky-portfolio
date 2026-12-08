import type { PersonalInfo } from "@/types";

export const personalInfo: PersonalInfo = {
  linkedin: "https://www.linkedin.com/in/ahmed-shawky-589977171/",
  email: "ahmed.shawky@gmail.com", 
  phone: "+20111031916",
  whatsapp: "+20111031916", 
  portrait: { src: "/images/portrait.jpg", width: 576, height: 720 },
  experienceYears: 17,
  leadershipPositions: 4,
  careerStages: 3,
  graduationYear: 2005,
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
