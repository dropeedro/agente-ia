"use client";

export default function TypingDots() {
  const Dot = ({ delay }: { delay: string }) => (
    <span
      className="inline-block w-2 h-2 rounded-full bg-gray-400 animate-bounce"
      style={{ animationDelay: delay }}
    />
  );
  return (
    <div className="flex items-center gap-2 px-3 py-2">
      <Dot delay="0ms" />
      <Dot delay="150ms" />
      <Dot delay="300ms" />
    </div>
  );
}
