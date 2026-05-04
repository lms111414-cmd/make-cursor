import { EXERCISES } from "../../../shared/data/exercises";

export function getRecommendations(answers) {
  const hasMatch = (exerciseValues = [], answerValue) => {
    const safeValues = Array.isArray(exerciseValues) ? exerciseValues : [];
    if (Array.isArray(answerValue)) {
      return answerValue.some((selected) => safeValues.includes(selected));
    }
    return safeValues.includes(answerValue || "");
  };

  const getMatchedCount = (exerciseValues = [], answerValue) => {
    const safeValues = Array.isArray(exerciseValues) ? exerciseValues : [];
    if (Array.isArray(answerValue)) {
      return answerValue.filter((selected) => safeValues.includes(selected)).length;
    }
    return safeValues.includes(answerValue || "") ? 1 : 0;
  };

  const optionalWeights = {
    style: 1.3,
    place: 1.1,
    withWho: 1.0,
    goal: 1.4,
    time: 0.8
  };
  const styleBonus = 0.5; // 성향 일치 추가 점수
  const exclusivityMultiplier = 1.2; // 전용 조건 우대 배수

  const maxRawScore =
    Object.values(optionalWeights).reduce((sum, weight) => sum + weight * exclusivityMultiplier, 0) +
    styleBonus;

  const optionalKeys = ["style", "place", "withWho", "goal", "time"];

  const scored = EXERCISES
    .filter((exercise) => hasMatch(exercise.tags.budget, answers.budget))
    .map((exercise) => {
      let rawScore = 0;
      let matchedOptionalCount = 0;
      let matchSpecificity = 0;

      optionalKeys.forEach((key) => {
        const matched = hasMatch(exercise.tags[key], answers[key]);
        if (!matched) return;

        matchedOptionalCount += 1;
        const values = Array.isArray(exercise.tags[key]) ? exercise.tags[key] : [];
        const isExclusive = values.length === 1;
        const weighted = optionalWeights[key] * (isExclusive ? exclusivityMultiplier : 1);
        rawScore += weighted;
        matchSpecificity += 1 / Math.max(values.length, 1);

        if (key === "style") {
          rawScore += styleBonus;
        }
      });

      const score = Math.round((rawScore / maxRawScore) * 100);

      const matchedGoals = Array.isArray(answers.goal)
        ? answers.goal.filter((goal) => (exercise.tags.goal || []).includes(goal))
        : [];
      const matchedGoalText = matchedGoals.length ? ` (${matchedGoals.join(", ")})` : "";

      const styleMatched = hasMatch(exercise.tags.style, answers.style);
      const goalMatchedCount = getMatchedCount(exercise.tags.goal, answers.goal);

      // 완전 일치가 없을 때 사용할 차선책 우선순위 점수
      const fallbackScore =
        (styleMatched ? 3 : 0) +
        goalMatchedCount * 2 +
        matchedOptionalCount +
        rawScore;

      return {
        ...exercise,
        score,
        rawScore,
        matchSpecificity,
        matchedOptionalCount,
        fallbackScore,
        recommendationReason: `예산·성향·목적 조건이 일치해서 추천됐습니다${matchedGoalText}.`
      };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.rawScore !== a.rawScore) return b.rawScore - a.rawScore;
      return b.matchSpecificity - a.matchSpecificity;
    });

  const hasPerfectMatch = scored.some((item) => item.matchedOptionalCount === optionalKeys.length);

  if (hasPerfectMatch) {
    return scored.slice(0, 3);
  }

  return [...scored]
    .sort((a, b) => {
      if (b.fallbackScore !== a.fallbackScore) return b.fallbackScore - a.fallbackScore;
      if (b.matchSpecificity !== a.matchSpecificity) return b.matchSpecificity - a.matchSpecificity;
      return b.rawScore - a.rawScore;
    })
    .slice(0, 3);
}
