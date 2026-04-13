import { madreQuestions } from "./questions/madre";
import { padreQuestions } from "./questions/padre";
import { vendedorQuestions } from "./questions/vendedor";
import { coachQuestions } from "./questions/coach";
import type { Question, Role } from "./types";

export const questionsByRole: Record<Role, Question[]> = {
  madre: madreQuestions,
  padre: padreQuestions,
  vendedor: vendedorQuestions,
  coach: coachQuestions,
};

export function getQuestions(role: Role): Question[] {
  return questionsByRole[role];
}

export { getProfile, profiles } from "./profiles";
export * from "./types";
export * from "./scoring";
