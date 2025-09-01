"use client";

export default function QuickChips({
  onPick,
  disabled,
}: {
  onPick: (text: string) => void;
  disabled?: boolean;
}) {
  const items = [
    "Seguridad: plan en simple",
    "Economía y empleo",
    "Salud: tiempos y cobertura",
    "Educación: aprendizajes y becas",
    "Pensiones",
    "Regiones: descentralización",
  ];

  return (
    <section
      role="group"
      aria-label="Preguntas rápidas"
      className="mt-4 flex flex-col items-center md:items-start"
    >
      {/* Mini título */}
      <p className="w-full font-bold text-md text-gray-800 mb-5">Preguntas rápidas</p>


      {/* Chips */}
      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
        {items.map((t) => (
          <button
            key={t}
            onClick={() => onPick(t)}
            disabled={disabled}
            className="px-3 py-1.5 rounded-full bg-white/80 hover:bg-white text-gray-900 border border-gray-200 shadow-sm text-sm transition-colors disabled:opacity-50"
          >
            {t}
          </button>
        ))}
      </div>
    </section>
  );
}
