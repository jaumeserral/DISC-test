import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import {
  AXES,
  ROLE_EMOJIS,
  ROLE_LABELS,
  type Axis,
  type Role,
  type Scores,
} from "@/lib/disc/types";
import { getProfile } from "@/lib/disc/profiles";

interface Row {
  id: string;
  role: Role;
  scores: Scores;
  top_profile: Axis;
  created_at: string;
}

const axisBg: Record<Axis, string> = {
  D: "bg-disc-D",
  I: "bg-disc-I",
  S: "bg-disc-S",
  C: "bg-disc-C",
};

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("es-ES", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function HistoryPage() {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("results")
    .select("id, role, scores, top_profile, created_at")
    .order("created_at", { ascending: false });

  const rows = (data ?? []) as Row[];

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-4 py-8">
      <header className="mb-6 flex items-center justify-between text-sm">
        <Link href="/roles" className="text-neutral-500 hover:text-neutral-900">
          ← Roles
        </Link>
        <span className="font-medium text-neutral-900">Historial</span>
      </header>

      <h1 className="mb-1 text-2xl font-semibold text-neutral-900">Tus tests</h1>
      <p className="mb-6 text-sm text-neutral-600">
        Resultados que has guardado, del más reciente al más antiguo.
      </p>

      {error && (
        <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          No se pudo cargar el historial: {error.message}
        </p>
      )}

      {rows.length === 0 ? (
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
          <p className="mb-4 text-neutral-700">
            Aún no has guardado ningún test.
          </p>
          <Link
            href="/roles"
            className="inline-block rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Elegir un rol
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {rows.map((row) => {
            const profile = getProfile(row.role, row.top_profile);
            const max = Math.max(...AXES.map((a) => row.scores[a]), 1);
            return (
              <li
                key={row.id}
                className="rounded-2xl bg-white p-4 shadow-sm"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xl" aria-hidden>
                        {ROLE_EMOJIS[row.role]}
                      </span>
                      <span className="text-sm font-medium text-neutral-900">
                        {ROLE_LABELS[row.role]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-neutral-500">
                      {formatDate(row.created_at)}
                    </p>
                  </div>
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white ${axisBg[row.top_profile]}`}
                    title={profile.name}
                  >
                    {row.top_profile}
                  </span>
                </div>

                <p className="mb-3 text-sm text-neutral-700">{profile.name}</p>

                <div className="flex items-end gap-2">
                  {AXES.map((axis) => {
                    const pct = (row.scores[axis] / max) * 100;
                    return (
                      <div key={axis} className="flex flex-1 flex-col items-center gap-1">
                        <div className="flex h-14 w-full items-end overflow-hidden rounded bg-neutral-100">
                          <div
                            className={`w-full ${axisBg[axis]}`}
                            style={{ height: `${pct}%` }}
                          />
                        </div>
                        <div className="flex w-full items-center justify-between text-[10px] text-neutral-500">
                          <span className="font-semibold text-neutral-700">{axis}</span>
                          <span className="tabular-nums">{row.scores[axis]}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
