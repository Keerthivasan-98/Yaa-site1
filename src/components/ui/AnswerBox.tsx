export function AnswerBox({ children, label = "Quick answer" }: { children: React.ReactNode; label?: string }) {
  return (
    <aside className="answer-box clay-card my-6 rounded-2xl border-l-4 border-l-brand-600 p-5">
      <p className="mb-1 text-xs font-bold uppercase tracking-wide text-brand-600">{label}</p>
      <p className="text-lg font-medium leading-relaxed text-ink">{children}</p>
    </aside>
  );
}
