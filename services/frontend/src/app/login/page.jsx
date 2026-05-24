"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";

import api from "@/services/api";
import { useAuth } from "@/context/AuthContext";
import SuccessAnimation from "@/components/SuccessAnimation";

const BRAND = "#790d7f";

const paises = [
  { id: 1, nombre: "Colombia" },
  { id: 2, nombre: "Ecuador" },
  { id: 3, nombre: "Chile" },
  { id: 4, nombre: "Argentina" },
];

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({ username: "", password: "", pais_id: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [userName, setUserName] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await api.post("/auth/login", form);
      login(response.data.token, response.data.user);
      setUserName(response.data.user?.nombre || "");
      setSuccess(true);
      setTimeout(() => router.push("/"), 2000);
    } catch (error) {
      alert(
        axios.isAxiosError(error)
          ? error.response?.data?.message || "Error al iniciar sesión"
          : "Error inesperado"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputCls = "w-full border border-gray-200 bg-gray-50 p-3 rounded-xl outline-none focus:border-purple-400 transition text-sm";

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ background: "linear-gradient(135deg, #f5e8f7 0%, #ede9fe 100%)" }}>
      <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md">

        {success ? (
          <SuccessAnimation
            title={userName ? `¡Bienvenido, ${userName}!` : "¡Sesión iniciada!"}
            subtitle="Redirigiendo al inicio..."
          />
        ) : (
          <>
            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-md" style={{ background: "linear-gradient(135deg, #790d7f 0%, #9333ea 100%)" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </div>

            <h1 className="text-2xl font-black text-center mb-1" style={{ color: BRAND }}>
              Iniciar sesión
            </h1>
            <p className="text-center text-gray-400 text-sm mb-8">
              Accede a tu cuenta de Latinoamérica Comparte
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block mb-1.5 text-sm font-semibold text-gray-600">País</label>
                <select name="pais_id" value={form.pais_id} onChange={handleChange} className={inputCls} required>
                  <option value="">Seleccione un país</option>
                  {paises.map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                </select>
              </div>

              <div>
                <label className="block mb-1.5 text-sm font-semibold text-gray-600">Usuario</label>
                <input type="text" name="username" value={form.username} onChange={handleChange} placeholder="Ingrese su usuario" className={inputCls} required />
              </div>

              <div>
                <label className="block mb-1.5 text-sm font-semibold text-gray-600">Contraseña</label>
                <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Ingrese su contraseña" className={inputCls} required />
              </div>

              <div className="flex justify-between text-xs mt-1">
                <Link href="/forgot-password" className="hover:underline" style={{ color: BRAND }}>¿Olvidaste tu contraseña?</Link>
                <Link href="/security-question" className="hover:underline" style={{ color: BRAND }}>Pregunta de seguridad</Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-xl text-white font-bold transition-all hover:brightness-110 disabled:opacity-60 mt-2 flex items-center justify-center gap-2"
                style={{ background: "linear-gradient(135deg, #790d7f 0%, #9333ea 100%)" }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                      <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                    </svg>
                    Ingresando...
                  </>
                ) : "Iniciar sesión"}
              </button>

              <Link href="/register" className="w-full border py-3 rounded-xl text-center text-sm font-semibold transition hover:bg-purple-50" style={{ borderColor: BRAND, color: BRAND }}>
                Crear una cuenta
              </Link>

              <Link href="/" className="text-center text-xs text-gray-400 hover:text-gray-600 transition">
                ← Volver al inicio
              </Link>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
