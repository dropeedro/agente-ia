"use client";
import { useEffect, useRef, useState } from "react";
import Chat, { Msg } from "../components/Chat";
import InputBar from "../components/InputBar";
// arriba
import QuickChips from "../components/QuickChips";


const GREETING =
    "¡Hola! Soy Evelyn. Gracias por interesarte en conocer más sobre mi programa de gobierno. Me gustaría conocerte un poco: ¿cómo te llamas y desde qué ciudad o región me escribes? Así puedo adaptar mejor mis respuestas. Si quieres, cuéntame también por qué tema te gustaría empezar (seguridad, economía, salud, educación, pensiones o regiones).";

// --- NUEVO: tipo y extractor simple de perfil (nombre / ciudad) ---
type Profile = { name?: string; location?: string };

function extractProfile(text: string): Profile {
  const p: Profile = {};
  // nombre: "me llamo Ana", "mi nombre es Pedro", "soy Juan Pérez"
  const nameMatch = text.match(/(?:me llamo|mi nombre es|soy)\s+([A-ZÁÉÍÓÚÑ][\wáéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑ][\wáéíóúñ]+){0,2})/i);
  if (nameMatch) p.name = nameMatch[1].trim();

  // ubicación: "desde Santiago", "de Valparaíso", "soy de Antofagasta"
  const locMatch = text.match(/(?:desde|de|soy de)\s+([A-Za-zÁÉÍÓÚÜÑ][\w\sáéíóúüñ.-]{2,40})/i);
  if (locMatch) p.location = locMatch[1].trim();

  return p;
}
// -------------------------------------------------------------------

export default function Page() {
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: "greeting", role: "bot", text: GREETING, ts: 0 },
  ]);
  const [loading, setLoading] = useState(false);
  const [docked, setDocked] = useState(false);

  const [sessionId] = useState(() =>
    typeof crypto !== "undefined" ? crypto.randomUUID() : "session"
  );
  const abortRef = useRef<AbortController | null>(null);

  // --- NUEVO: perfil de la sesión (se envía como context) ---
  const [profile, setProfile] = useState<Profile>({});
  // ----------------------------------------------------------

  useEffect(() => {
    setMsgs((m) => {
      if (m.length && m[0].id === "greeting" && m[0].ts === 0) {
        const copy = [...m];
        copy[0] = { ...copy[0], ts: Date.now() };
        return copy;
      }
      return m;
    });
  }, []);

  async function send(text: string) {
    if (!docked) setDocked(true);

    const userMsg: Msg = {
      id:
        typeof crypto !== "undefined"
          ? crypto.randomUUID()
          : String(Math.random()),
      role: "user",
      text,
      ts: Date.now(),
    };
    setMsgs((m) => [...m, userMsg]);

    setLoading(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      // --- NUEVO: actualizar perfil si se detecta en este mensaje ---
      let nextProfile = profile;
      if (!profile.name || !profile.location) {
        const found = extractProfile(text);
        if (found.name || found.location) {
          nextProfile = { ...profile, ...found };
          setProfile(nextProfile);
        }
      }
      // --------------------------------------------------------------

      const res = await fetch("/api/chat", {
        method: "POST",
        body: JSON.stringify({
          message: text,
          sessionId,
          // --- NUEVO: enviar contexto al webhook ---
          context: nextProfile,
          // ----------------------------------------
        }),
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
      });

      if (!res.ok || !res.body) throw new Error("n8n error");

      const botId =
        typeof crypto !== "undefined"
          ? crypto.randomUUID()
          : String(Math.random());
      let botText = "";
      setMsgs((m) => [
        ...m,
        { id: botId, role: "bot", text: "", ts: Date.now() },
      ]);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        botText += decoder.decode(value, { stream: true });
        setMsgs((m) => {
          const copy = [...m];
          const idx = copy.findIndex((x) => x.id === botId);
          if (idx >= 0) copy[idx] = { ...copy[idx], text: botText };
          return copy;
        });
      }
    } catch {
      setMsgs((m) => [
        ...m,
        {
          id:
            typeof crypto !== "undefined"
              ? crypto.randomUUID()
              : String(Math.random()),
          role: "bot",
          text: "Lo siento, no pude procesar tu mensaje. Intenta de nuevo.",
          ts: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
      abortRef.current = null;
    }
  }

  function cancel() {
    abortRef.current?.abort();
  }

  // Contenedor del compositor: anclado a bottom siempre, animamos SOLO transform
  const wrapperBase =
    "fixed left-1/2 z-50 -translate-x-1/2 w-[min(760px,92vw)] bottom-6 md:bottom-8";
  const wrapperAnim =
    "will-change-transform transition-transform duration-700 md:duration-800 ease-[cubic-bezier(0.22,1,0.36,1)]";
  const wrapperTransform = docked
    ? "translate-y-0 scale-100"
    : "translate-y-[-40vh] scale-105"; // arranca visualmente centrado

  return (
    <main className="mx-auto max-w-2xl min-h-screen flex flex-col p-4 pb-44">
      <header className="mb-3">
        <h1 className="text-xl font-semibold mb-5 mt-5">Asistente del Programa</h1>        
      </header>

      <Chat msgs={msgs} loading={loading} />

      {/* // dentro del return, justo encima del composer flotante: */}
      {!docked && !loading && (
        <QuickChips onPick={(t) => send(t)} disabled={loading} />
      )}
      {/* Composer flotante animado (siempre bottom, solo transform cambia) */}
      <div className={[wrapperBase, wrapperAnim, wrapperTransform].join(" ")}>
        <InputBar
          variant={docked ? "docked" : "centered"}
          onSend={send}
          disabled={loading}
          onCancel={cancel}
        />
      </div>
    </main>
  );
}
