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
    const currentAnswer = answers[currentQuestion.id];
    if (currentQuestion.selectionType === "multi") {
      return Array.isArray(currentAnswer) && currentAnswer.length > 0;
    }
    return Boolean(currentAnswer);
  }, [answers, currentQuestion]);

  const selectAnswer = (questionId, option) => {
    const question = QUESTIONS.find((item) => item.id === questionId);
    if (!question) return;

    if (question.selectionType === "multi") {
      setAnswers((prev) => {
        const selected = Array.isArray(prev[questionId]) ? prev[questionId] : [];
        const alreadySelected = selected.includes(option);

        if (alreadySelected) {
          return {
            ...prev,
            [questionId]: selected.filter((item) => item !== option)
          };
        }

        if (selected.length >= (question.maxSelections || 3)) {
          return prev;
        }

        return {
          ...prev,
          [questionId]: [...selected, option]
        };
      });
      return;
    }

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
