import { EXERCISES } from "../../../shared/data/exercises";

export function getRecommendations(answers) {
  const scored = EXERCISES.map((exercise) => {
    const keys = Object.keys(exercise.tags);
    const matched = keys.filter((key) =>
      exercise.tags[key].includes(answers[key] || "")
    ).length;
    const score = Math.round((matched / keys.length) * 100);
    return {
      ...exercise,
      score
    };
  }).sort((a, b) => b.score - a.score);

  return scored.filter((item) => item.score > 0).slice(0, 3);
}
