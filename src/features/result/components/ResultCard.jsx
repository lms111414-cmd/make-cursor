import { useState } from "react";

export function ResultCard({ item }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="relative h-40 w-full bg-gradient-to-r from-sky-100 via-indigo-50 to-violet-100">
        {!imageFailed ? (
          <img
            src={item.image}
            alt={`${item.name} 대표 이미지`}
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-6xl">{item.emoji || "🏅"}</div>
        )}
      </div>

      <div className="p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">{item.name}</h3>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-800">
          {item.score}% 적합
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-600">{item.recommendationReason}</p>
      <p className="mt-2 text-sm text-slate-600">
        효과: {item.effects.join(", ")}에 도움을 줄 수 있어요.
      </p>
      </div>
    </article>
  );
}
