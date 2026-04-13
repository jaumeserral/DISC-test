import { AXES, Axis, Scores } from "./types";

export function emptyScores(): Scores {
  return { D: 0, I: 0, S: 0, C: 0 };
}

export function computeScores(answers: Axis[]): Scores {
  const scores = emptyScores();
  for (const a of answers) scores[a] += 1;
  return scores;
}

export function topProfile(scores: Scores): Axis {
  let best: Axis = "D";
  let bestValue = -1;
  for (const axis of AXES) {
    if (scores[axis] > bestValue) {
      bestValue = scores[axis];
      best = axis;
    }
  }
  return best;
}
