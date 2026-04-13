"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import QuestionCard from "@/components/QuestionCard";
import { computeScores, topProfile } from "@/lib/disc/scoring";
import type { Axis, Question, Role } from "@/lib/disc/types";
import { ROLE_LABELS } from "@/lib/disc/types";
import { shuffle } from "@/lib/utils/shuffle";

interface Props {
  role: Role;
  questions: Question[];
}

// Breve delay para que el usuario vea su selección antes de avanzar
const ADVANCE_DELAY_MS = 220;

export default function TestClient({ role, questions }: Props) {
  const router = useRouter();
  const seedRef = useRef<number>(Math.floor(Math.random() * 1_000_000_007) + 1);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(Axis | null)[]>(() =>
    new Array(questions.length).fill(null)
  );
  const [locked, setLocked] = useState(false);

  const shuffledOptions = useMemo(() => {
    return questions.map((q, i) => shuffle(q.options, seedRef.current + i * 7919));
  }, [questions]);

  const total = questions.length;
  const q = questions[current];
  const opts = shuffledOptions[current];
  const selected = answers[current];
  const isLast = current === total - 1;

  function finish(finalAnswers: Axis[]) {
    const scores = computeScores(finalAnswers);
    const top = topProfile(scores);
    try {
      sessionStorage.setItem(
        "disc:lastResult",
        JSON.stringify({ role, scores, top, at: Date.now() })
      );
    } catch {
      // ignore storage errors
    }
    router.push(`/result/${role}`);
  }

  function onSelect(axis: Axis) {
    if (locked) return;
    setLocked(true);

    const nextAnswers = answers.slice();
    nextAnswers[current] = axis;
    setAnswers(nextAnswers);

    window.setTimeout(() => {
      if (isLast) {
        finish(nextAnswers as Axis[]);
      } else {
        setCurrent((c) => c + 1);
        setLocked(false);
      }
    }, ADVANCE_DELAY_MS);
  }

  function onPrev() {
    if (locked) return;
    if (current > 0) setCurrent((c) => c - 1);
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-4 py-8">
      <div className="mb-6 flex items-center justify-between text-sm">
        <Link href="/roles" className="text-neutral-500 hover:text-neutral-900">
          ← Otro rol
        </Link>
        <span className="font-medium text-neutral-900">{ROLE_LABELS[role]}</span>
      </div>

      <div className="mb-6">
        <ProgressBar current={current + 1} total={total} />
      </div>

      <div className="mb-8 rounded-2xl bg-white p-5 shadow-sm sm:p-6">
        <QuestionCard
          prompt={q.prompt}
          options={opts}
          selected={selected}
          onSelect={onSelect}
        />
      </div>

      <div className="mt-auto flex items-center justify-start gap-3 pt-4">
        <button
          type="button"
          onClick={onPrev}
          disabled={current === 0 || locked}
          className="rounded-xl border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-700 transition hover:border-neutral-400 disabled:opacity-40"
        >
          ← Anterior
        </button>
        <p className="ml-auto text-xs text-neutral-500">Toca una opción para continuar</p>
      </div>
    </main>
  );
}
