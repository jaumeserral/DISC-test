import Link from "next/link";
import type { Role } from "@/lib/disc/types";

const roleStyles: Record<Role, string> = {
  madre: "hover:border-disc-D focus-visible:ring-disc-D",
  padre: "hover:border-disc-I focus-visible:ring-disc-I",
  vendedor: "hover:border-disc-S focus-visible:ring-disc-S",
  coach: "hover:border-disc-C focus-visible:ring-disc-C",
};

interface Props {
  role: Role;
  emoji: string;
  label: string;
}

export default function RoleCard({ role, emoji, label }: Props) {
  return (
    <Link
      href={`/test/${role}`}
      className={`group flex items-center gap-4 rounded-2xl border-2 border-neutral-200 bg-white p-5 shadow-sm transition focus:outline-none focus-visible:ring-2 ${roleStyles[role]}`}
    >
      <span className="text-4xl" aria-hidden>
        {emoji}
      </span>
      <span className="flex-1 text-lg font-medium">{label}</span>
      <span className="text-neutral-400 transition group-hover:translate-x-1 group-hover:text-neutral-700">
        →
      </span>
    </Link>
  );
}
