import { notFound } from "next/navigation";
import ResultClient from "./result-client";
import { ROLES, type Role } from "@/lib/disc/types";

interface Props {
  params: { role: string };
}

export default function ResultPage({ params }: Props) {
  const role = params.role as Role;
  if (!ROLES.includes(role)) notFound();
  return <ResultClient role={role} />;
}
