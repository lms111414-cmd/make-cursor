import { QuestionStep } from "../features/onboarding/components/QuestionStep";
import { useOnboardingSurvey } from "../features/onboarding/model/useOnboardingSurvey";

export function OnboardingPage({ onComplete }) {
  const {
    answers,
    currentQuestion,
    isCurrentAnswered,
    isLastStep,
    stepIndex,
    totalSteps,
    selectAnswer,
    nextStep,
    prevStep
  } = useOnboardingSurvey();

  const handleNext = () => {
    if (!isCurrentAnswered) return;
    if (isLastStep) {
      onComplete(answers);
      return;
    }
    nextStep();
  };

  const progressPercent = ((stepIndex + 1) / totalSteps) * 100;

  return (
    <main className="px-4 py-12">
      <QuestionStep
        question={currentQuestion}
        stepIndex={stepIndex}
        totalSteps={totalSteps}
        selectedOption={answers[currentQuestion.id]}
        onSelect={selectAnswer}
        onNext={handleNext}
        onPrev={prevStep}
        canGoNext={isCurrentAnswered}
        isLastStep={isLastStep}
        progressPercent={progressPercent}
      />
    </main>
  );
}
