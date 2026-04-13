"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProfileCard from "@/components/ProfileCard";
import ScoreBars from "@/components/ScoreBars";
import { getProfile } from "@/lib/disc/profiles";
import type { Axis, Role, Scores } from "@/lib/disc/types";
import { ROLE_LABELS } from "@/lib/disc/types";
import { createClient } from "@/lib/supabase/client";

interface StoredResult {
  role: Role;
  scores: Scores;
  top: Axis;
  at: number;
}

type SaveState = "idle" | "saving" | "saved" | "error";

export default function ResultClient({ role }: { role: Role }) {
  const [result, setResult] = useState<StoredResult | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("disc:lastResult");
      if (raw) {
        const parsed = JSON.parse(raw) as StoredResult;
        if (parsed.role === role) setResult(parsed);
      }
    } catch {
      // ignore
    }
    setLoaded(true);
  }, [role]);

  async function onSave() {
    if (!result) return;
    setSaveState("saving");
    setErrorMsg(null);
    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setSaveState("error");
      setErrorMsg("Sesión no encontrada. Vuelve a entrar.");
      return;
    }
    const { error } = await supabase.from("results").insert({
      user_id: user.id,
      role: result.role,
      scores: result.scores,
      top_profile: result.top,
    });
    if (error) {
      setSaveState("error");
      setErrorMsg(error.message);
      return;
    }
    setSaveState("saved");
  }

  if (!loaded) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-8 text-center text-neutral-500">
        Cargando...
      </main>
    );
  }

  if (!result) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col px-4 py-8">
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
          <p className="mb-4 text-neutral-700">
            No hay un resultado reciente para <strong>{ROLE_LABELS[role]}</strong>.
          </p>
          <Link
            href={`/test/${role}`}
            className="inline-block rounded-xl bg-neutral-900 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Hacer el test
          </Link>
        </div>
      </main>
    );
  }

  const profile = getProfile(role, result.top);

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-4 py-8">
      <header className="mb-6 flex items-center justify-between text-sm">
        <Link href="/roles" className="text-neutral-500 hover:text-neutral-900">
          ← Otro rol
        </Link>
        <span className="font-medium text-neutral-900">{ROLE_LABELS[role]}</span>
      </header>

      <h1 className="mb-1 text-2xl font-semibold text-neutral-900">Tu resultado</h1>
      <p className="mb-6 text-sm text-neutral-600">
        Basado en 20 respuestas. Puntuación por eje:
      </p>

      <div className="mb-8 rounded-2xl bg-white p-5 shadow-sm">
        <ScoreBars scores={result.scores} top={result.top} />
      </div>

      <div className="mb-6">
        <ProfileCard profile={profile} />
      </div>

      <div className="flex flex-col gap-3">
        <button
          onClick={onSave}
          disabled={saveState === "saving" || saveState === "saved"}
          className="rounded-xl bg-neutral-900 py-3 text-base font-medium text-white transition hover:bg-neutral-800 disabled:opacity-50"
        >
          {saveState === "saving"
            ? "Guardando..."
            : saveState === "saved"
              ? "✓ Resultado guardado"
              : "Guardar resultado en mi cuenta"}
        </button>
        {errorMsg && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{errorMsg}</p>
        )}

        <div className="flex gap-3">
          <Link
            href={`/test/${role}`}
            className="flex-1 rounded-xl border border-neutral-200 bg-white py-3 text-center text-base font-medium text-neutral-700 hover:border-neutral-400"
          >
            Repetir
          </Link>
          <Link
            href="/roles"
            className="flex-1 rounded-xl border border-neutral-200 bg-white py-3 text-center text-base font-medium text-neutral-700 hover:border-neutral-400"
          >
            Otro rol
          </Link>
        </div>
      </div>
    </main>
  );
}
