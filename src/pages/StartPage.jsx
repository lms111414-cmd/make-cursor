import { Button } from "../shared/ui/Button";

export function StartPage({ onStart }) {
  const sportStickers = [
    { label: "러닝", emoji: "🏃" },
    { label: "클라이밍", emoji: "🧗" },
    { label: "발레", emoji: "🩰" },
    { label: "요가", emoji: "🧘" },
    { label: "수영", emoji: "🏊" },
    { label: "테니스", emoji: "🎾" },
    { label: "헬스", emoji: "🏋️" },
    { label: "사이클", emoji: "🚴" }
  ];

  return (
    <main className="mx-auto mt-12 max-w-2xl rounded-3xl bg-white p-8 text-center shadow-lg">
      <p className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
        30초 취향 설문
      </p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
        나에게 딱 맞는 운동 찾기
      </h1>
      <p className="mt-3 text-slate-600">
        성향, 예산, 목적만 입력하면 러닝부터 클라이밍, 발레까지
        <br />
        내 라이프스타일에 맞춘 운동을 빠르게 추천해드려요.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {sportStickers.map((sticker) => (
          <div
            key={sticker.label}
            className="rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-50 to-white p-4 shadow-sm"
          >
            <div className="text-2xl">{sticker.emoji}</div>
            <p className="mt-2 text-sm font-semibold text-slate-700">{sticker.label}</p>
          </div>
        ))}
      </div>

      <Button
        className="mt-8 w-full bg-sky-600 py-3 text-white hover:bg-sky-700 sm:w-auto"
        onClick={onStart}
      >
        시작하기
      </Button>
    </main>
  );
}
