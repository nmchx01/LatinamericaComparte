"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";

import api from "@/services/api";
import SuccessAnimation from "@/components/SuccessAnimation";
import { ArrowLeftIcon } from "@/components/icons";

const BRAND = "#790d7f";

const paises = [
  { id: 1, nombre: "Colombia" },
  { id: 2, nombre: "Ecuador" },
  { id: 3, nombre: "Chile" },
  { id: 4, nombre: "Argentina" },
];

const preguntasSeguridad = [
  "¿Cuál es tu ciudad favorita?",
  "¿Cuál fue tu primera mascota?",
  "¿Cuál es el nombre de tu mejor amigo de infancia?",
  "¿Cuál es tu comida favorita?",
];

const EMPTY = {
  nombre: "", apellido: "", username: "", pais_id: "",
  pregunta_seguridad: "", respuesta_seguridad: "", email: "", password: "",
};

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [form, setForm] = useState(EMPTY);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/register", form);
      setSuccess(true);
      setTimeout(() => router.push("/login"), 2500);
    } catch (error) {
      alert(
        axios.isAxiosError(error)
          ? error.response?.data?.message || "Error al registrarse"
          : "Error inesperado"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 outline-none focus:border-purple-400 transition text-sm";

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12" style={{ background: "linear-gradient(135deg, #f5e8f7 0%, #ede9fe 100%)" }}>
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        {success ? (
          <SuccessAnimation
            title="¡Cuenta creada!"
            subtitle="Tu cuenta fue registrada exitosamente. Redirigiendo al inicio de sesión..."
          >
            <Link
              href="/login"
              className="px-7 py-2.5 rounded-full text-sm font-bold border-2 transition hover:bg-purple-50"
              style={{ borderColor: BRAND, color: BRAND }}
            >
              Ir al inicio de sesión
            </Link>
          </SuccessAnimation>
        ) : (
          <>
            <div className="mb-5">
              <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-[#790d7f] transition">
                <ArrowLeftIcon size={14} /> Volver al inicio
              </Link>
            </div>

            <div className="flex justify-center mb-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md" style={{ background: "linear-gradient(135deg, #790d7f 0%, #9333ea 100%)" }}>
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <line x1="19" y1="8" x2="19" y2="14" />
                  <line x1="22" y1="11" x2="16" y2="11" />
                </svg>
              </div>
            </div>

            <h1 className="text-2xl font-black text-center mb-1" style={{ color: BRAND }}>
              Crear cuenta
            </h1>
            <p className="text-gray-400 text-center text-sm mb-7">
              Únete a Latinoamérica Comparte
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-3">
                <input type="text" name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} className={inputCls} required />
                <input type="text" name="apellido" placeholder="Apellido" value={form.apellido} onChange={handleChange} className={inputCls} required />
              </div>

              <input type="text" name="username" placeholder="Usuario" value={form.username} onChange={handleChange} className={inputCls} required />

              <select name="pais_id" value={form.pais_id} onChange={handleChange} className={inputCls} required>
                <option value="">Seleccione un país</option>
                {paises.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
              </select>

              <select name="pregunta_seguridad" value={form.pregunta_seguridad} onChange={handleChange} className={inputCls} required>
                <option value="">Pregunta de seguridad</option>
                {preguntasSeguridad.map((q) => <option key={q} value={q}>{q}</option>)}
              </select>

              <input type="text" name="respuesta_seguridad" placeholder="Respuesta de seguridad" value={form.respuesta_seguridad} onChange={handleChange} className={inputCls} required />

              <input type="email" name="email" placeholder="Correo electrónico" value={form.email} onChange={handleChange} className={inputCls} required />

              <input type="password" name="password" placeholder="Contraseña" value={form.password} onChange={handleChange} className={inputCls} required />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white font-bold transition-all hover:brightness-110 disabled:opacity-60 flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg, #790d7f 0%, #9333ea 100%)" }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                    </svg>
                    Registrando...
                  </>
                ) : "Registrarme"}
              </button>

              <Link href="/login" className="text-center text-sm hover:underline" style={{ color: BRAND }}>
                ¿Ya tienes cuenta? Inicia sesión
              </Link>
            </form>
          </>
        )}
      </div>
    </main>
  );
}
