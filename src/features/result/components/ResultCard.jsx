export function ResultCard({ item }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">{item.name}</h3>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-800">
          {item.score}% 적합
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-600">이런 사람에게 추천: {item.reasonTemplate}</p>
    </article>
  );
}
