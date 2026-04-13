"use client";

import type { Axis, Option } from "@/lib/disc/types";

interface Props {
  prompt: string;
  options: Option[];
  selected: Axis | null;
  onSelect: (axis: Axis) => void;
}

export default function QuestionCard({ prompt, options, selected, onSelect }: Props) {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-lg font-medium leading-snug text-neutral-900 sm:text-xl">
        {prompt}
      </h2>
      <div className="flex flex-col gap-2">
        {options.map((option) => {
          const isSelected = selected === option.axis;
          return (
            <button
              key={option.axis}
              type="button"
              onClick={() => onSelect(option.axis)}
              className={`rounded-2xl border-2 bg-white px-4 py-4 text-left text-base transition focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 ${
                isSelected
                  ? "border-neutral-900 ring-1 ring-neutral-900"
                  : "border-neutral-200 hover:border-neutral-400"
              }`}
            >
              {option.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
