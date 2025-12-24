export type Profile = "P1" | "P2" | "P3" | "P4";
export type ModuleKey = "BASE" | "DOM" | "SANITARIO" | "TRANSPORTE";

export type RequirementStatus =
  | "NOT_STARTED"
  | "IN_PROGRESS"
  | "DONE"
  | "EXPIRED"
  | "NOT_APPLICABLE";

export type Priority = "LOW" | "MED" | "HIGH";

export type OnboardingAnswers = {
  hasLocal: boolean;
  attendsPublic: boolean;
  hasFood: boolean;
  hasTransport: boolean;
  vehicleIsPrimary: boolean;
  hasWorksOrChange: boolean;
};

export type ClassificationResult = {
  profile: Profile;
  modules: ModuleKey[];
};
