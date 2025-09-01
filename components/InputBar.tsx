"use client";
import { useEffect, useRef, useState } from "react";

export default function InputBar({
  onSend,
  disabled,
  onCancel,
  variant = "docked",
}: {
  onSend: (text: string) => void;
  disabled?: boolean;
  onCancel?: () => void;
  variant?: "centered" | "docked";
}) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [val, setVal] = useState("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = Math.min(200, el.scrollHeight) + "px";
  }, [val]);

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  function submit() {
    const text = val.trim();
    if (!text || disabled) return;
    onSend(text);
    setVal("");
  }

  const boxPad = variant === "centered" ? "p-4" : "p-3";
  const textSizing =
    variant === "centered"
      ? "min-h-[72px] text-base md:text-lg"
      : "min-h-[44px] text-base";
  const btnPad = variant === "centered" ? "px-5 py-3" : "px-4 py-3";

  return (
    <div
      className={[
        "flex items-end gap-2 border border-gray-200 rounded-2xl bg-white shadow-lg",
        "transition-all duration-500",
        boxPad,
      ].join(" ")}
    >
      <textarea
        ref={ref}
        autoFocus
        value={val}
        onChange={(e) => setVal(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Escribe tu pregunta…"
        className={[
          "flex-1 resize-none leading-relaxed bg-transparent",
          "outline-none focus:outline-none focus:ring-0 focus-visible:outline-none", // ← sin borde negro
          "placeholder:text-gray-400 caret-black",
          "transition-[min-height] duration-500",
          textSizing,
        ].join(" ")}
        rows={1}
        disabled={!!disabled}
      />
      {!disabled ? (
        <button
          onClick={submit}
          className={[
            "rounded-xl bg-black text-white disabled:opacity-50",
            "transition-colors",
            btnPad,
          ].join(" ")}
          disabled={!val.trim()}
        >
          Enviar
        </button>
      ) : (
        <button
          onClick={onCancel}
          className={[btnPad, "rounded-xl bg-gray-200 text-gray-900"].join(" ")}
        >
          Cancelar
        </button>
      )}
    </div>
  );
}
