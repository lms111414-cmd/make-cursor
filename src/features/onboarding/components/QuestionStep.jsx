import { Button } from "../../../shared/ui/Button";

export function QuestionStep({
  question,
  selectedOption,
  onSelect,
  onNext,
  onPrev,
  canGoNext,
  isLastStep,
  progressText
}) {
  return (
    <section className="mx-auto max-w-xl rounded-2xl bg-white p-6 shadow">
      <p className="text-sm text-slate-500">{progressText}</p>
      <h2 className="mt-2 text-xl font-bold">{question.title}</h2>

      <div className="mt-6 space-y-3">
        {question.options.map((option) => (
          <button
            key={option}
            className={`w-full rounded-xl border px-4 py-3 text-left transition ${
              selectedOption === option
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
