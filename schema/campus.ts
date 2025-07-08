import { user } from "@nextui-org/theme";
import { z } from "zod";

export const CampusLeaderSchema = z.object({
  userId: z.string(),
  WhyCapterLeader: z.string().min(1, { message: "This field is required" }),
  LeaderShipExperience: z.string().min(1, { message: "This field is required" }),
  StudentOrganizations: z.string().min(1, { message: "Required Field" }),
  StrategyForSoarx: z.string().min(1, { message: "This field is required" }),
  CoreTeamSoarx: z.string().min(1, { message: "This field is required" }),
  QualitiesForTeam: z.string().min(1, { message: "This field is required" }),
  WeekHoursForChapterLeader: z.string().min(1, { message: "Week Hours Required" }),
  OneYearCommitment: z.string().min(1, { message: "Required Field" }),
  HearAboutSoarx: z.string().min(1, { message: "Required Field" }),
  AdditionalInfo: z.string().optional()
});


export const CampusAmbassadorSchema = z.object({
  userId: z.string(),
  WhyCampusAmbassador: z.string().min(1, { message: "This field is required" }),
  EventOrganization: z.string().min(1, { message: "This field is required" }),
  TechnicalSkills: z.string().min(1, { message: "Required Field" }),
  StudentOrganizations: z.string().min(1, { message: "Required Field" }),
  WeekHoursForAmbassador: z.string().min(1, { message: "Week Hours Required" }),
  SixMonthCommitment: z.string().min(1, { message: "Required Field" }),
  HearAboutSoarx: z.string().min(1, { message: "Required Field" }),
  AdditionalInfo: z.string().optional(),
})

export type CampusLeaderSchemaProps = z.infer<typeof CampusLeaderSchema>;
export type CampusAmbassadorSchemaProps = z.infer<typeof CampusAmbassadorSchema>;