/** Slow-moving coloured light (CSS only, see .aurora in globals.css). Paused for reduced motion. */
export function Aurora({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`aurora ${className}`}>
      <i />
      <i />
      <i />
    </div>
  );
}
