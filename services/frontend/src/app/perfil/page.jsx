"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { MailIcon, GlobeIcon, UserIcon, TagIcon, ArrowLeftIcon } from "@/components/icons";

const BRAND = "#790d7f";
const GRADIENT = "linear-gradient(135deg, #790d7f 0%, #9333ea 100%)";

function Avatar({ nombre = "", apellido = "" }) {
  const initials = `${nombre[0] ?? ""}${apellido[0] ?? ""}`.toUpperCase();
  return (
    <div
      className="flex items-center justify-center rounded-full text-white font-black text-3xl shadow-xl"
      style={{ width: 96, height: 96, background: GRADIENT }}
    >
      {initials || "?"}
    </div>
  );
}

function Field({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-purple-100 shadow-sm">
      <span className="mt-1 text-purple-400"><Icon size={20} /></span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-purple-400">{label}</p>
        <p className="text-gray-800 font-semibold text-base mt-0.5">{value || "—"}</p>
      </div>
    </div>
  );
}

export default function PerfilPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-50">
        <p className="text-gray-500 text-lg">No has iniciado sesión.</p>
        <Link
          href="/login"
          className="px-6 py-2 rounded-full text-white font-semibold text-sm transition hover:brightness-110"
          style={{ background: GRADIENT }}
        >
          Iniciar sesión
        </Link>
      </div>
    );
  }

  const rolLabel = user.rol
    ? user.rol.charAt(0).toUpperCase() + user.rol.slice(1)
    : "Usuario";

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-slate-100">

      {/* ── Header con gradiente ── */}
      <div className="w-full pt-20" style={{ background: GRADIENT }}>
        <div className="max-w-3xl mx-auto px-6 pt-10 pb-20 flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-white/80 hover:text-white text-sm font-semibold transition"
          >
            <ArrowLeftIcon size={16} /> Volver
          </button>
        </div>
      </div>

      {/* ── Card principal ── */}
      <div className="max-w-3xl mx-auto px-6 -mt-12 pb-16">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

          {/* Cabecera de la card */}
          <div className="px-8 pt-8 pb-6 flex items-center gap-6 border-b border-purple-50">
            <Avatar nombre={user.nombre} apellido={user.apellido ?? ""} />
            <div>
              <h1 className="text-2xl font-black text-gray-900">
                {user.nombre} {user.apellido}
              </h1>
              <p className="text-sm text-purple-500 font-semibold mt-1">@{user.username}</p>
              <span
                className="inline-block mt-2 text-xs font-bold px-3 py-1 rounded-full text-white"
                style={{ background: GRADIENT }}
              >
                {rolLabel}
              </span>
            </div>
          </div>

          {/* Campos */}
          <div className="p-8 grid sm:grid-cols-2 gap-4">
            <Field icon={MailIcon} label="Correo electrónico" value={user.email} />
            <Field icon={GlobeIcon} label="País" value={user.pais?.nombre || "Sin país asignado"} />
            <Field icon={UserIcon} label="Nombre de usuario" value={user.username} />
            <Field icon={TagIcon} label="Rol" value={rolLabel} />
          </div>

          {/* Acciones */}
          <div className="px-8 pb-8 flex flex-wrap gap-3">
            <button
              onClick={() => { logout(); router.push("/"); }}
              className="px-5 py-2.5 rounded-full border-2 text-sm font-semibold transition hover:bg-purple-50"
              style={{ borderColor: BRAND, color: BRAND }}
            >
              Cerrar sesión
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
