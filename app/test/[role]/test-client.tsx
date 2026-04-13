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

export default function TestClient({ role, questions }: Props) {
  const router = useRouter();
  const seedRef = useRef<number>(Math.floor(Math.random() * 1_000_000_007) + 1);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(Axis | null)[]>(() =>
    new Array(questions.length).fill(null)
  );

  const shuffledOptions = useMemo(() => {
    return questions.map((q, i) => shuffle(q.options, seedRef.current + i * 7919));
  }, [questions]);

  const total = questions.length;
  const q = questions[current];
  const opts = shuffledOptions[current];
  const selected = answers[current];
  const isLast = current === total - 1;
  const canNext = selected !== null;

  function onSelect(axis: Axis) {
    setAnswers((prev) => {
      const next = prev.slice();
      next[current] = axis;
      return next;
    });
  }

  function onNext() {
    if (!canNext) return;
    if (!isLast) {
      setCurrent((c) => c + 1);
      return;
    }
    // Finish
    const full = answers.slice();
    full[current] = selected as Axis;
    const finalAnswers = full as Axis[];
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

  function onPrev() {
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

      <div className="mt-auto flex items-center justify-between gap-3 pt-4">
        <button
          type="button"
          onClick={onPrev}
          disabled={current === 0}
          className="rounded-xl border border-neutral-200 bg-white px-5 py-3 text-base font-medium text-neutral-700 transition hover:border-neutral-400 disabled:opacity-40"
        >
          Anterior
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={!canNext}
          className="flex-1 rounded-xl bg-neutral-900 px-5 py-3 text-base font-medium text-white transition hover:bg-neutral-800 disabled:opacity-40"
        >
          {isLast ? "Ver resultado" : "Siguiente"}
        </button>
      </div>
    </main>
  );
}
