import { useEffect } from "react";
import { motion } from "framer-motion";

const SPORT_ICONS = ["🏃", "🧗", "🩰", "🏊", "🚴", "🏋️"];

export function LoadingPage({ onDone }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDone();
    }, 1800);

    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
      <div className="grid grid-cols-3 gap-4">
        {SPORT_ICONS.map((icon, index) => (
          <motion.div
            key={`${icon}-${index}`}
            className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-3xl shadow"
            animate={{ opacity: [0.35, 1, 0.35], y: [0, -4, 0] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: index * 0.1,
              ease: "easeInOut"
            }}
          >
            {icon}
          </motion.div>
        ))}
      </div>

      <p className="mt-8 text-lg font-semibold text-slate-700">딱 맞는 운동 찾는 중</p>
      <div className="mt-3 flex items-center gap-2">
        {[0, 1, 2].map((dot) => (
          <motion.span
            key={dot}
            className="h-2.5 w-2.5 rounded-full bg-sky-500"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: dot * 0.18,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>
    </main>
  );
}
