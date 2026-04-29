import { useMemo, useState } from "react";
import { QUESTIONS } from "../config/questions";

export function useOnboardingSurvey() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentQuestion = QUESTIONS[stepIndex];
  const totalSteps = QUESTIONS.length;
  const isLastStep = stepIndex === totalSteps - 1;

  const isCurrentAnswered = useMemo(() => {
    if (!currentQuestion) return false;
    return Boolean(answers[currentQuestion.id]);
  }, [answers, currentQuestion]);

  const selectAnswer = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const nextStep = () => {
    if (!isCurrentAnswered) return;
    setStepIndex((prev) => Math.min(prev + 1, totalSteps - 1));
  };

  const prevStep = () => setStepIndex((prev) => Math.max(prev - 1, 0));

  return {
    answers,
    currentQuestion,
    isCurrentAnswered,
    isLastStep,
    stepIndex,
    totalSteps,
    selectAnswer,
    nextStep,
    prevStep
  };
}
