import { EXERCISES } from "../../../shared/data/exercises";

export function getRecommendations(answers) {
  const hasMatch = (exerciseValues = [], answerValue) => {
    if (Array.isArray(answerValue)) {
      return answerValue.some((selected) => exerciseValues.includes(selected));
    }
    return exerciseValues.includes(answerValue || "");
  };

  const scored = EXERCISES.map((exercise) => {
    const scoreMap = {
      budget: 1,
      style: 1,
      place: 1,
      withWho: 1,
      goal: 1,
      time: 1
    };

    const maxScore = Object.values(scoreMap).reduce((sum, value) => sum + value, 0);
    const matchedWeight = Object.entries(scoreMap).reduce((sum, [key, weight]) => {
      if (hasMatch(exercise.tags[key], answers[key])) {
        return sum + weight;
      }
      return sum;
    }, 0);

    const score = Math.round((matchedWeight / maxScore) * 100);

    const matchedGoals = Array.isArray(answers.goal)
      ? answers.goal.filter((goal) => exercise.tags.goal.includes(goal))
      : [];
    const matchedGoalText = matchedGoals.length ? ` (${matchedGoals.join(", ")})` : "";

    return {
      ...exercise,
      score,
      recommendationReason: `예산·성향·목적 조건이 일치해서 추천됐습니다${matchedGoalText}.`
    };
  }).sort((a, b) => b.score - a.score);

  return scored.filter((item) => item.score > 0).slice(0, 3);
}
