import { notFound } from "next/navigation";
import TestClient from "./test-client";
import { getQuestions } from "@/lib/disc";
import { ROLES, type Role } from "@/lib/disc/types";

interface Props {
  params: { role: string };
}

export default function TestPage({ params }: Props) {
  const role = params.role as Role;
  if (!ROLES.includes(role)) notFound();
  const questions = getQuestions(role);
  return <TestClient role={role} questions={questions} />;
}
