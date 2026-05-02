import { Button } from "../../../shared/ui/Button";
import { motion } from "framer-motion";

export function QuestionStep({
  question,
  stepIndex,
  totalSteps,
  selectedOption,
  onSelect,
  onNext,
  onPrev,
  canGoNext,
  isLastStep,
  progressPercent
}) {
  const isMultiSelect = question.selectionType === "multi";
  const selectedCount = Array.isArray(selectedOption) ? selectedOption.length : 0;
  const maxSelections = question.maxSelections || 3;

  const isSelected = (option) => {
    if (isMultiSelect) {
      return Array.isArray(selectedOption) && selectedOption.includes(option);
    }
    return selectedOption === option;
  };

  return (
    <section className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow">
      <div className="mb-5">
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-sky-500 to-indigo-500"
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
          />
        </div>
        <p className="mt-2 text-right text-xs font-medium text-slate-500">
          {stepIndex + 1} / {totalSteps}
        </p>
      </div>

      <motion.h2
        key={question.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="text-xl font-bold"
      >
        {question.title}
      </motion.h2>
      {isMultiSelect ? (
        <p className="mt-2 text-sm text-slate-500">
          최대 {maxSelections}개까지 선택할 수 있어요. ({selectedCount}/{maxSelections})
        </p>
      ) : null}

      <div className="mt-6 space-y-3">
        {question.options.map((option) => (
          <button
            key={option}
            className={`w-full rounded-xl border px-4 py-3 text-left transition ${
              isSelected(option)
                ? "border-sky-500 bg-sky-50 text-sky-800"
                : "border-slate-200 bg-white hover:border-slate-300"
            }`}
            onClick={() => onSelect(question.id, option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-6 flex justify-between">
        <Button className="bg-slate-100 text-slate-700" onClick={onPrev}>
          이전
        </Button>
        <Button
          className={`text-white ${canGoNext ? "bg-sky-600" : "bg-slate-300"}`}
          onClick={onNext}
          disabled={!canGoNext}
        >
          {isLastStep ? "결과 보기" : "다음"}
        </Button>
      </div>
    </section>
  );
}
