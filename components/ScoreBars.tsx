import { AXES, type Axis, type Scores } from "@/lib/disc/types";

const axisColor: Record<Axis, string> = {
  D: "bg-disc-D",
  I: "bg-disc-I",
  S: "bg-disc-S",
  C: "bg-disc-C",
};

const axisLabel: Record<Axis, string> = {
  D: "Dominante",
  I: "Influyente",
  S: "Estable",
  C: "Concienzudo",
};

interface Props {
  scores: Scores;
  top: Axis;
}

export default function ScoreBars({ scores, top }: Props) {
  const max = Math.max(...AXES.map((a) => scores[a]), 1);
  return (
    <div className="flex flex-col gap-3">
      {AXES.map((axis) => {
        const pct = (scores[axis] / max) * 100;
        const isTop = axis === top;
        return (
          <div key={axis} className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between text-sm">
              <span className={`font-medium ${isTop ? "text-neutral-900" : "text-neutral-600"}`}>
                <span className="mr-2 inline-block w-4 font-bold">{axis}</span>
                {axisLabel[axis]}
              </span>
              <span className="tabular-nums text-neutral-700">{scores[axis]}</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-200">
              <div
                className={`h-full rounded-full ${axisColor[axis]} transition-all duration-500`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
