"use client";

export default function HeroGreeting({
  text,
  leaving,
}: {
  text: string;
  leaving: boolean; // true cuando se envía la primera pregunta
}) {
  // Burbuja grande, centrada; al salir, se desplaza levemente hacia la izquierda y se desvanece
  const base =
    "fixed z-40 left-1/2 top-[30vh] -translate-x-1/2 w-[min(900px,92vw)]";
  const bubble =
    "rounded-2xl bg-white text-gray-900 shadow-2xl border border-gray-200";
  const anim =
    "will-change-transform transition-transform duration-800 ease-[cubic-bezier(0.22,1,0.36,1)]";
  const fade =
    "transition-opacity duration-600 ease-out";

  // Estados de transform: inicial centrado y ligeramente grande; al salir, se mueve y se desvanece
  const transform = leaving
    ? "-translate-x-[60%] translate-y-[10vh] scale-95 opacity-0"
    : "translate-y-0 scale-[1.03] opacity-100";

  return (
    <div className={`${base} ${anim} ${fade} ${transform}`}>
      <div className={`${bubble} p-5 md:p-6`}>
        <div className="mb-1 text-[11px] opacity-70">
          <span className="font-medium">Evelyn</span>
        </div>
        <p className="whitespace-pre-wrap leading-relaxed text-base md:text-lg">
          {text}
        </p>
      </div>
    </div>
  );
}
