import RoleCard from "@/components/RoleCard";
import { ROLE_EMOJIS, ROLE_LABELS, ROLES } from "@/lib/disc/types";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "./logout-button";

export default async function RolesPage() {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-4 py-10">
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Elige un rol</h1>
          <p className="mt-1 text-sm text-neutral-600">
            El test se adapta al rol que elijas (20 preguntas).
          </p>
        </div>
        <LogoutButton email={user?.email ?? ""} />
      </header>

      <div className="flex flex-col gap-3">
        {ROLES.map((role) => (
          <RoleCard
            key={role}
            role={role}
            emoji={ROLE_EMOJIS[role]}
            label={ROLE_LABELS[role]}
          />
        ))}
      </div>

      <div className="mt-6 text-center">
        <a
          href="/history"
          className="text-sm text-neutral-600 underline-offset-2 hover:underline"
        >
          Ver historial de tests →
        </a>
      </div>
    </main>
  );
}
