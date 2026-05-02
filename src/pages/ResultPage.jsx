import { ResultCard } from "../features/result/components/ResultCard";
import { getRecommendations } from "../features/result/lib/recommendationEngine";
import { Button } from "../shared/ui/Button";

export function ResultPage({ answers, onRetry }) {
  const results = getRecommendations(answers);

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h2 className="text-2xl font-extrabold">추천 결과</h2>
      <p className="mt-2 text-slate-600">
        선택한 조건을 바탕으로 매칭 스코어가 높은 운동 최대 3개를 보여드려요.
      </p>

      {results.length === 0 ? (
        <section className="mt-6 rounded-2xl bg-white p-6 text-center shadow">
          <p className="text-slate-700">일치하는 결과가 없어요. 조건을 다시 선택해보세요.</p>
          <Button className="mt-4 bg-sky-600 text-white" onClick={onRetry}>
            다시 고르러 가기
          </Button>
        </section>
      ) : (
        <section className="mt-6 space-y-4">
          {results.map((item) => (
            <ResultCard key={item.id} item={item} />
          ))}
          <Button className="bg-slate-100 text-slate-700" onClick={onRetry}>
            다시 설문하기
          </Button>
        </section>
      )}
    </main>
  );
}
