"use client";
import { useEffect, useRef } from "react";
import TypingDots from "./TypingDots";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";


export type Msg = { id: string; role: "user" | "bot"; text: string; ts: number };

// Formateador fijo: mismo locale y zona en server/cliente
const fmt = new Intl.DateTimeFormat("es-CL", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "America/Santiago",
});

function formatTime(ts: number) {
  if (!ts) return ""; // en SSR no mostramos hora
  return fmt.format(new Date(ts));
}

export default function Chat({
  msgs,
  loading,
}: {
  msgs: Msg[];
  loading: boolean;
}) {
  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, loading]);

  return (
    <div className="flex-1 space-y-3">
      {msgs.map((m) => {
        const isBot = m.role === "bot";
        return (
          <div key={m.id} className="w-full">
            <div
              className={`group relative max-w-[85%] rounded-2xl p-3 shadow ${
                isBot
                  ? "bg-white text-gray-900 float-left"
                  : "bg-gray-900 text-white float-right"
              }`}
            >
              <div className="mb-1 text-[11px] opacity-70">
                <span className="font-medium">{isBot ? "Evelyn" : "Tú"}</span>
                {m.ts > 0 && (
                  <span suppressHydrationWarning> • {formatTime(m.ts)}</span>
                )}
              </div>
              {/* CONTENIDO DEL MENSAJE (BOT o USER) */}
{m.role === "bot" ? (
  <div className="prose prose-sm max-w-none prose-p:my-0 prose-ul:my-1 prose-ol:my-1 prose-li:my-0">
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: (props) => (
          <a {...props} target="_blank" rel="noopener noreferrer" />
        ),
        ul: (props) => <ul {...props} className="list-disc pl-5 my-2" />,
        ol: (props) => <ol {...props} className="list-decimal pl-5 my-2" />,
        li: (props) => <li {...props} className="my-0.5" />,
      }}
    >
      {m.text}
    </ReactMarkdown>
  </div>
) : (
  // para el mensaje del usuario puedes dejar texto plano
  <p className="whitespace-pre-wrap leading-relaxed">{m.text}</p>
)}


              {isBot && (
                <button
                  onClick={() => navigator.clipboard.writeText(m.text)}
                  className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-gray-200 hover:bg-gray-300 text-gray-800 px-2 py-1 rounded-full"
                  aria-label="Copiar respuesta"
                  title="Copiar"
                >
                  Copiar
                </button>
              )}
            </div>
            <div className="clear-both" />
          </div>
        );
      })}
      {loading && (
        <div className="w-full">
          <div className="max-w-[85%] rounded-2xl p-1 shadow-lg bg-white text-gray-900 float-left">
            <TypingDots />
          </div>
          <div className="clear-both" />
        </div>
      )}
      <div ref={endRef} />
    </div>
  );
}
