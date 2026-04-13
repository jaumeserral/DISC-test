export type Role = "madre" | "padre" | "vendedor" | "coach";

export const ROLES: Role[] = ["madre", "padre", "vendedor", "coach"];

export type Axis = "D" | "I" | "S" | "C";

export const AXES: Axis[] = ["D", "I", "S", "C"];

export interface Option {
  axis: Axis;
  text: string;
}

export interface Question {
  id: number;
  prompt: string;
  options: [Option, Option, Option, Option];
}

export interface Profile {
  axis: Axis;
  name: string;
  description: string;
  tips: [string, string, string];
}

export type Scores = Record<Axis, number>;

export const ROLE_LABELS: Record<Role, string> = {
  madre: "Como madre",
  padre: "Como padre",
  vendedor: "Como vendedor",
  coach: "Como coach",
};

export const ROLE_EMOJIS: Record<Role, string> = {
  madre: "👩",
  padre: "👨",
  vendedor: "💼",
  coach: "🎯",
};
