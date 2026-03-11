export interface SurveyData {
  // Step 1 — Who are you
  name: string;
  city: string;
  occupation: string;

  // Step 2 — Skills & Resources
  skillToTeach: string;
  skillToLearn: string;
  hasToolToLend: boolean;
  toolDescription: string;
  hasSpace: boolean;
  spaceDescription: string;

  // Step 3 — How you connect
  currentMethod: string;
  openToStranger: boolean;
  preferredContext: string[];
  frequency: string;

  // Step 4 — generated
  fortunaCode: string;
}

export type StepId = 1 | 2 | 3 | 4;
