"use client";

import { useState } from "react";
import { SendIcon } from "@/components/icons";
import SuccessAnimation from "@/components/SuccessAnimation";

const EMPTY = { nombre: "", apellido: "", telefono: "", pais: "", correo: "", mensaje: "" };
const BRAND = "#790d7f";

export default function Contacto() {
  const [form, setForm] = useState(EMPTY);
  const [enviado, setEnviado] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setForm(EMPTY);
    setLoading(false);
    setEnviado(true);
  };

  const inputCls = "px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-purple-400 bg-gray-50 text-sm transition";

  return (
    <section id="contacto" className="py-20 bg-gray-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2
          className="text-4xl md:text-5xl font-black text-center mb-4"
          style={{ color: BRAND }}
        >
          CONTÁCTANOS
        </h2>
        <p className="text-gray-500 text-center mb-12">
          Pronto uno de nuestros gerentes regionales se pondrá en contacto contigo
        </p>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 min-h-[380px]">
          {enviado ? (
            <SuccessAnimation
              title="¡Mensaje enviado!"
              subtitle="Pronto uno de nuestros gerentes regionales se pondrá en contacto contigo."
            >
              <button
                onClick={() => setEnviado(false)}
                className="px-7 py-2.5 rounded-full text-sm font-bold border-2 transition hover:bg-purple-50"
                style={{ borderColor: BRAND, color: BRAND }}
              >
                Enviar otro mensaje
              </button>
            </SuccessAnimation>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">Nombre *</label>
                  <input type="text" placeholder="Tu nombre" required value={form.nombre} onChange={set("nombre")} className={inputCls} />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">Apellido</label>
                  <input type="text" placeholder="Tu apellido" value={form.apellido} onChange={set("apellido")} className={inputCls} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">Teléfono</label>
                  <input type="tel" placeholder="+57 300 123 4567" value={form.telefono} onChange={set("telefono")} className={inputCls} />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-gray-700">País</label>
                  <select value={form.pais} onChange={set("pais")} className={inputCls + " bg-gray-50"}>
                    <option value="">Selecciona tu país</option>
                    <option value="colombia">Colombia</option>
                    <option value="ecuador">Ecuador</option>
                    <option value="chile">Chile</option>
                    <option value="argentina">Argentina</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-700">Correo electrónico *</label>
                <input type="email" placeholder="tucorreo@ejemplo.com" required value={form.correo} onChange={set("correo")} className={inputCls} />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-gray-700">¿En qué podemos ayudarte? *</label>
                <textarea
                  placeholder="Cuéntanos cómo podemos ayudarte..."
                  required
                  rows={4}
                  value={form.mensaje}
                  onChange={set("mensaje")}
                  className={inputCls + " resize-none"}
                />
              </div>

              <div className="flex justify-center">
                <button
                  type="submit"
                  disabled={loading}
                  className="relative flex items-center gap-2 font-bold text-white px-10 py-3 rounded-full transition-all hover:brightness-110 disabled:opacity-70 overflow-hidden"
                  style={{ backgroundColor: BRAND, minWidth: 180 }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                        <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                        <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar mensaje
                      <SendIcon size={15} />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
