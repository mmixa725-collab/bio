
import { useMemo, useState } from "react";

const reactions = ["🔥", "💯", "🖤", "🚀", "⚡"];

export default function App() {
  const [selectedReaction, setSelectedReaction] = useState<string | null>(null);
  const [reactionCount, setReactionCount] = useState(0);

  const skills = useMemo(
    () => ["C#", "Python", "Rust", "React", "C++", "TypeScript", "Go", "SQL"],
    [],
  );

  const onReactionClick = (emoji: string) => {
    setSelectedReaction(emoji);
    setReactionCount((prev) => prev + 1);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10 sm:px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/40 to-black/70" />

      <section className="relative w-full max-w-3xl rounded-[2rem] border border-white/15 bg-black/35 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.6)] backdrop-blur-2xl transition-transform duration-700 hover:-translate-y-1 sm:p-10">
        <p className="text-sm tracking-[0.35em] text-red-300/90">NEGATIVE</p>
        <h1 className="mt-3 text-4xl font-black uppercase leading-tight text-white sm:text-6xl">
          Negative
          <br />
          программист
        </h1>

        <p className="mt-5 max-w-2xl text-base text-zinc-200 sm:text-lg">
          Я - Negative. Занимаюсь разными направлениями в разработке, изучаю много языков
          программирования и каждый день прокачиваю себя. Мой код говорит за меня.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span
              key={skill}
              className="rounded-full border border-red-300/40 bg-red-600/20 px-3 py-1.5 text-sm text-red-100 transition duration-300 hover:-translate-y-0.5 hover:bg-red-500/35"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {skill}
            </span>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-lg font-medium text-white">Если посмотрел био, поставь реакцию</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {reactions.map((emoji) => {
              const active = selectedReaction === emoji;
              return (
                <button
                  key={emoji}
                  onClick={() => onReactionClick(emoji)}
                  className={`rounded-2xl border px-3 py-2 text-2xl transition duration-300 ${
                    active
                      ? "scale-110 border-red-300/80 bg-red-600/30"
                      : "border-white/15 bg-white/5 hover:scale-105 hover:border-white/30 hover:bg-white/10"
                  }`}
                  aria-label={`Поставить реакцию ${emoji}`}
                >
                  {emoji}
                </button>
              );
            })}
          </div>

          <p className="mt-4 text-sm text-zinc-300">
            {selectedReaction
              ? `Реакция принята ${selectedReaction} · Всего реакций: ${reactionCount}`
              : "Выбери реакцию ниже"}
          </p>
        </div>
      </section>
    </main>
  );
}
