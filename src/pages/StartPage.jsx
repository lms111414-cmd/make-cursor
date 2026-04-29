import { Button } from "../shared/ui/Button";

export function StartPage({ onStart }) {
  return (
    <main className="mx-auto mt-20 max-w-2xl rounded-3xl bg-white p-8 text-center shadow">
      <h1 className="text-3xl font-extrabold">나에게 딱 맞는 운동 찾기</h1>
      <p className="mt-3 text-slate-600">
        예산, 성향, 목적을 30초 설문으로 입력하면 맞춤 운동을 추천해드려요.
      </p>

      <ul className="mx-auto mt-6 max-w-md list-disc space-y-1 text-left text-slate-700">
        <li>예산</li>
        <li>운동 성향</li>
        <li>실내/실외</li>
        <li>혼자/같이</li>
        <li>운동 목적</li>
        <li>시간대</li>
      </ul>

      <Button className="mt-8 bg-sky-600 text-white" onClick={onStart}>
        시작하기
      </Button>
    </main>
  );
}
