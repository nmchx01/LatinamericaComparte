"use client";

import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import { chat } from "@/services/ragClient";
import { XIcon, SendIcon } from "@/components/icons";

// Cargado solo en cliente — dotLottie usa WebAssembly
const DotLottieReact = dynamic(
  () => import("@lottiefiles/dotlottie-react").then((m) => m.DotLottieReact),
  { ssr: false }
);

const BRAND = "#790d7f";
const BRAND_LIGHT = "#f3e8f5";
const LOTTIE_SRC = "/animations/Love%20is%20blind.lottie";

const WELCOME = {
  role: "bot",
  text: "Hola, soy Alma, la voz de Latinoamérica Comparte. Estoy aquí para contarte cómo transformamos vidas y comunidades en Colombia, Ecuador, Chile y Argentina. ¿En qué puedo acompañarte hoy?",
};

/** Mascota Alma — animated=true para el botón flotante, false para usos estáticos */
function AlmaLottie({ size = 40, animated = true, className = "" }) {
  return (
    <div
      className={className}
      style={{ width: size, height: size, flexShrink: 0 }}
    >
      <DotLottieReact
        src={LOTTIE_SRC}
        loop={animated}
        autoplay={animated}
        style={{ width: size, height: size }}
      />
    </div>
  );
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  // Refocus after the bot responds (loading goes true → false while chat is open)
  useEffect(() => {
    if (!loading && open) {
      inputRef.current?.focus();
    }
  }, [loading]);

  const sendMessage = async () => {
    const query = input.trim();
    if (!query || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: query }]);
    setInput("");
    setLoading(true);

    try {
      const { answer } = await chat({ query, top_k: 3 });
      setMessages((prev) => [...prev, { role: "bot", text: answer }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "En este momento no puedo responderte. Por favor intenta de nuevo en unos segundos.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">

      {/* ── Panel ── */}
      {open && (
        <div
          className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          style={{ width: "360px", height: "520px", border: "1px solid #e9d5f5" }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-5 py-3"
            style={{ background: `linear-gradient(135deg, ${BRAND} 0%, #9333ea 100%)` }}
          >
            <div className="flex items-center gap-3">
              {/* Mascota animada en el header — sin círculo */}
              <AlmaLottie size={52} animated />
              <div>
                <p className="text-white font-bold text-base leading-tight">Alma</p>
                <p className="text-purple-200 text-xs leading-tight">
                  Latinoamérica Comparte
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="text-white/60 hover:text-white transition"
              aria-label="Cerrar"
            >
              <XIcon size={18} />
            </button>
          </div>

          {/* Mensajes */}
          <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex items-end gap-2 ${
                  msg.role === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Avatar estático en mensajes — sin círculo, sin animación */}
                {msg.role === "bot" && (
                  <AlmaLottie size={36} animated={false} />
                )}

                <div
                  className={`max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "rounded-br-sm text-white"
                      : "rounded-bl-sm text-gray-700"
                  }`}
                  style={
                    msg.role === "user"
                      ? { backgroundColor: BRAND }
                      : { backgroundColor: BRAND_LIGHT }
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex items-end gap-2">
                <AlmaLottie size={36} animated={false} />
                <div
                  className="rounded-2xl rounded-bl-sm px-4 py-3"
                  style={{ backgroundColor: BRAND_LIGHT }}
                >
                  <span className="flex gap-1 items-center">
                    {[0, 160, 320].map((delay) => (
                      <span
                        key={delay}
                        className="h-1.5 w-1.5 rounded-full animate-bounce"
                        style={{ backgroundColor: BRAND, animationDelay: `${delay}ms` }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div
            className="flex gap-2 px-4 py-3"
            style={{ borderTop: "1px solid #e9d5f5" }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Escríbele a Alma..."
              disabled={loading}
              className="flex-1 rounded-xl px-3 py-2 text-sm outline-none disabled:opacity-50"
              style={{ border: `1.5px solid #d8b4fe`, backgroundColor: "#fdf8ff" }}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className="rounded-xl px-4 py-2 text-sm font-bold text-white transition hover:brightness-110 disabled:opacity-40"
              style={{
                background: `linear-gradient(135deg, ${BRAND} 0%, #9333ea 100%)`,
              }}
              aria-label="Enviar"
            >
              <SendIcon size={16} />
            </button>
          </div>

          {/* Footer */}
          <div className="text-center pb-2 px-3">
            <p className="text-gray-400 text-[10px]">
              Latinoamérica Comparte · Red de impacto social
            </p>
            <p className="text-gray-400 text-[10px] mt-0.5">
              Alma es una IA y puede cometer errores. Verifica la información importante.
            </p>
          </div>
        </div>
      )}

      {/* ── Botón flotante — mascota Alma libre, sin fondo ── */}
      {open ? (
        /* Botón cerrar: círculo pequeño y discreto */
        <button
          onClick={() => setOpen(false)}
          className="flex items-center justify-center rounded-full shadow-lg transition-all duration-200 hover:scale-105"
          style={{
            width: 44,
            height: 44,
            background: "rgba(121,13,127,0.15)",
            border: "1.5px solid rgba(121,13,127,0.35)",
            backdropFilter: "blur(6px)",
          }}
          aria-label="Cerrar Alma"
        >
          <span style={{ color: BRAND }}><XIcon size={18} /></span>
        </button>
      ) : (
        /* Mascota flotando con CTA imagen en cuadrante superior-izquierdo */
        <div className="relative" style={{ width: 150, height: 150 }}>
          <style>{`
            @keyframes floatCta {
              0%, 100% { transform: translateY(0px) rotate(0deg); }
              50% { transform: translateY(-10px) rotate(1deg); }
            }
            .alma-cta-float { animation: floatCta 3s ease-in-out infinite; }
          `}</style>

          {/* Imagen CTA — flotando en esquina superior izquierda */}
          <img
            src="/img/habla-con-alma.png"
            alt="¡Habla con Alma!!!"
            className="alma-cta-float"
            style={{
              position: "absolute",
              right: "30px",
              top: "-50px",
              width: "280px",
              pointerEvents: "none",
              userSelect: "none",
            }}
          />

          <button
            onClick={() => setOpen(true)}
            className="transition-all duration-200 hover:scale-110"
            style={{
              width: 150,
              height: 150,
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
              filter: "drop-shadow(0 4px 20px rgba(121,13,127,0.45))",
            }}
            aria-label="Hablar con Alma"
          >
            <AlmaLottie size={150} />
          </button>
        </div>
      )}
    </div>
  );
}
