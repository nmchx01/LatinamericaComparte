"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { XIcon, MenuIcon, ChevronRightIcon } from "@/components/icons";

/* ── PALETA ARGENTINA: azul de Latinoamérica Comparte ── */
const COLOR = "#4a90d9";
const COLOR_LIGHT = "#74b9ff";

/* ─── CONTADOR ANIMADO ─── */
function useCountUp(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

function StatCard({ numero, label }: { numero: number; label: string }) {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const count = useCountUp(numero, 1500, active);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className="flex flex-col items-center gap-2 text-center">
      <span className="text-5xl font-black" style={{ color: COLOR }}>{count}</span>
      <span className="text-gray-600 text-sm max-w-[160px]">{label}</span>
    </div>
  );
}

/* ─── NAVBAR ─── */
function NavbarArgentina() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Inicio", href: "#inicio" },
    { label: "Sobre nosotros", href: "#historia" },
    { label: "Programa Edifica", href: "#mision" },
    { label: "Noticias", href: "#noticias" },
    { label: "Contacto", href: "#contacto" },
  ];
  return (
    <nav className="fixed top-0 w-full z-50 shadow-lg bg-white">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        <Link href="/argentina">
          <img src="/img/Argentina Comparte.png" alt="Argentina Comparte" className="h-12 w-auto object-contain" />
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a key={l.href} href={l.href}
              className="text-gray-700 text-sm font-semibold hover:text-blue-600 transition-colors">
              {l.label}
            </a>
          ))}
          <Link href="/"
            className="text-white text-sm font-bold px-5 py-2 rounded-full transition-all hover:brightness-110"
            style={{ backgroundColor: COLOR }}>
            ← Latinoamérica
          </Link>
        </div>
        <button className="md:hidden text-gray-700" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"}>
          {open ? <XIcon size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-4 flex flex-col gap-3 bg-white border-t">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-gray-700 text-sm font-semibold"
              onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <Link href="/" className="text-sm font-bold" style={{ color: COLOR }}>← Volver al inicio</Link>
        </div>
      )}
    </nav>
  );
}

/* ─── HERO SLIDER ─── */
const slides = [
  {
    titulo: "Creamos oportunidades reales",
    subtitulo: "para que personas y familias en Argentina vuelvan a ser productivas.",
    badge: "EDIFICA — El programa de emprendimiento que transforma sueños en negocios sostenibles",
    cta: { label: "Quiero emprender", href: "#mision" },
  },
  {
    titulo: "Bienestar dentro y fuera de la empresa",
    subtitulo: "Acompañamos a las organizaciones argentinas fortaleciendo cultura, liderazgo y productividad humana.",
    badge: "",
    cta: { label: "Quiero más información", href: "#contacto" },
  },
  {
    titulo: "Más que ayuda,",
    subtitulo: "brindamos esperanza y oportunidades para un mañana más brillante y sostenible en Argentina.",
    badge: "",
    cta: { label: "Conócenos", href: "#historia" },
  },
];

function HeroArgentina() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);
  const s = slides[current];
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/img/ARGENTINA.jpg')"}} />
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(165deg, rgba(74,144,217,0.82) 0%, rgba(116,185,255,0.75) 50%, rgba(74,144,217,0.7) 100%)" }} />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {s.badge && (
          <span className="inline-block mb-4 text-xs font-bold text-white bg-white/20 px-4 py-2 rounded-full">{s.badge}</span>
        )}
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">{s.titulo}</h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">{s.subtitulo}</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href={s.cta.href}
            className="flex items-center gap-2 bg-white font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition-all duration-200"
            style={{ color: COLOR }}>
            <ChevronRightIcon size={16} />{s.cta.label}
          </a>
          <Link href="/"
            className="border-2 border-white text-white font-bold px-8 py-3 rounded-full hover:bg-white/10 transition-all duration-200">
            ← Volver al inicio
          </Link>
        </div>
        <div className="flex justify-center gap-2 mt-10">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-all ${i === current ? "bg-white scale-125" : "bg-white/40"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── DATOS ─── */
const publicos = [
  {
    icono: "/img/FAMILIA.jpg",
    titulo: "Personas y familias en procesos de reconstrucción económica",
    texto: "La llamada pobreza oculta o vergonzante, esa que no está en las calles. Vive en hogares donde un cambio inesperado –una quiebra, un despido, una enfermedad– desordena la vida y la autoestima. A estas familias les damos lo más valioso: una oportunidad real para volver a levantarse, recuperar su productividad y reconstruir su futuro desde el emprendimiento.",
    href: "https://colombiacomparte.com/programa-edifica/",
  },
  {
    icono: "/img/EMPRENDEDORES.jpg",
    titulo: "Emprendedores que quieren crear o fortalecer su negocio",
    texto: "A través de nuestro programa EDIFICA de altos estudios en emprendimiento, acompañamos a visionarios con mentoría, crecimiento personal, estrategia, finanzas, marketing, modelo de negocio y acompañamiento real y humano.",
    href: "https://colombiacomparte.com/programa-edifica/",
  },
  {
    icono: "/img/EMPRESAS.jpg",
    titulo: "Empresas comprometidas con su gente",
    texto: "Apoyamos a las organizaciones a fortalecer cultura, bienestar, liderazgo, productividad humana, vinculación emocional y sentido de propósito. Ya sea acompañando a los colaboradores o a sus familias, ayudamos a construir equipos con mayor compromiso y desempeño.",
    href: "https://colombiacomparte.com/sobre-nosotros/#organizaciones",
  },
];
const noticias = [
  {
    titulo: "Argentina Comparte lanza su primer programa EDIFICA",
    resumen: "Con gran entusiasmo, Argentina Comparte lanzó su primer programa de altos estudios en emprendimiento, marcando el inicio de una nueva era de transformación productiva en el país.",
    href: "#",
    imagen: "https://colombiacomparte.com/wp-content/uploads/2023/08/Edifica_logo-03-580x435.png",
    fecha: "2024",
  },
  {
    titulo: "Empresas argentinas se unen a la red Latinoamérica Comparte",
    resumen: "Nuevas organizaciones del sector privado argentino se suman a la misión de transformar vidas y fortalecer el tejido humano y productivo del país.",
    href: "#",
    imagen: "https://colombiacomparte.com/wp-content/uploads/2024/02/evento-580x435.png",
    fecha: "2024",
  },
];

/* ══════════════════════════════════════════
   PÁGINA PRINCIPAL
══════════════════════════════════════════ */
export default function ArgentinaPage() {
  return (
    <main className="font-sans">
      <NavbarArgentina />
      <HeroArgentina />

      {/* ── A QUIÉNES APOYAMOS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4" style={{ color: COLOR }}>
            A quiénes apoyamos
          </h2>
          <p className="text-center text-gray-500 mb-14 max-w-2xl mx-auto">
            En <strong>Argentina Comparte</strong> impulsamos el progreso humano y productivo dentro y fuera de la empresa.
            Acompañamos a tres públicos principales:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {publicos.map((p) => (
            <div
              key={p.titulo}
              className="bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >

              {/* Imagen superior */}
              <div className="w-full h-56 overflow-hidden">
                <img
                  src={p.icono}
                  alt={p.titulo}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Contenido */}
              <div className="p-8 flex flex-col gap-4 flex-1">
                <h3 className="text-xl font-bold text-gray-900 leading-snug">
                  {p.titulo}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed flex-1">
                  {p.texto}
                </p>

                <a
                  href={p.href}
                  className="text-sm font-bold hover:underline"
                  style={{ color: COLOR }}
                >
                  Más información →
                </a>
              </div>
            </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MISIÓN EN ACCIÓN ── */}
      <section id="mision" className="py-16" style={{ background: `linear-gradient(135deg, ${COLOR_LIGHT}, ${COLOR})` }}>
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Nuestra misión en acción</h2>
          <p className="text-white/80 mb-10">
            En Argentina Comparte, nuestra labor se sustenta en tres pilares fundamentales:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { titulo: "Programa EDIFICA", desc: "Altos estudios en emprendimiento" },
              { titulo: "Coaches certificados", desc: "Desarrollo integral de la persona" },
              { titulo: "Apoyo espiritual", desc: "Fortaleza interna y propósito" },
            ].map((item) => (
              <div key={item.titulo}
                className="bg-white/10 border border-white/20 rounded-2xl p-6 text-white hover:bg-white/20 transition-all">
                <h3 className="font-bold text-lg mb-2">{item.titulo}</h3>
                <p className="text-white/70 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
          <a href="#contacto"
            className="inline-block bg-white font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition-all"
            style={{ color: COLOR }}>
            Conócenos
          </a>
        </div>
      </section>

      {/* ── HISTORIA ── */}
      <section id="historia" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-10" style={{ color: COLOR }}>
            NUESTRA HISTORIA
          </h2>
          <div className="bg-white rounded-2xl shadow-sm p-10 text-gray-700 leading-relaxed space-y-4">
            <p>Argentina Comparte nació del mismo espíritu que transformó Colombia: la convicción de que <strong>cuando una persona se levanta, su comunidad avanza</strong>.</p>
            <p>Inspirados en la historia real de <strong>Carolina Ruiz Herrera</strong> y <strong>Eduardo Del Castillo</strong>, fundadores de Colombia Comparte, quienes vivieron en carne propia lo que significa perderlo todo y aún así levantarse.</p>
            <p><em>Descubrieron algo poderoso:</em> cuando una persona vuelve a sentirse productiva, vuelve a vivir.</p>
            <p>Guiados por ese mismo propósito, Argentina Comparte acompaña a personas que enfrentan la pobreza oculta: familias que, a pesar de su esfuerzo, vieron quebrarse su estabilidad emocional, económica y profesional.</p>
            <p>Hoy, somos parte de una red continental que impulsa:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-600 pl-2">
              <li>Emprendimiento con propósito</li>
              <li>Bienestar empresarial</li>
              <li>Cultura organizacional</li>
              <li>Liderazgo humano</li>
              <li>Productividad sostenible</li>
            </ul>
            <p className="font-semibold pt-2" style={{ color: COLOR }}>
              Cuando una persona se transforma, su familia cambia. Y cuando las familias están bien, las empresas prosperan.
            </p>
          </div>
        </div>
      </section>

      {/* ── IMPACTO ── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-14" style={{ color: COLOR }}>
            Nuestro Impacto
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatCard numero={280} label="Personas y familias en su reconstrucción productiva" />
            <StatCard numero={22} label="Empresas comprometidas con su gente" />
            <StatCard numero={14} label="Mentores y voluntarios al servicio del propósito" />
            <StatCard numero={2} label="Años transformando vidas en Argentina" />
          </div>
        </div>
      </section>

      {/* ── BANNER EMPRENDEDORES ── */}
      <section className="py-16 text-white text-center" style={{ background: `linear-gradient(135deg, ${COLOR}, ${COLOR_LIGHT})` }}>
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Únete al movimiento en Argentina</h2>
          <p className="text-white/80 mb-8">Personas que transformaron su historia y hoy inspiran a otros.</p>
          <a href="#contacto"
            className="inline-block bg-white font-bold px-8 py-3 rounded-full hover:bg-blue-50 transition-all"
            style={{ color: COLOR }}>
            Conoce a los emprendedores
          </a>
        </div>
      </section>

      {/* ── NOTICIAS ── */}
      <section id="noticias" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-4xl md:text-5xl font-black" style={{ color: COLOR }}>Noticias</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {noticias.map((n) => (
              <a key={n.titulo} href={n.href}
                className="group bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                {n.imagen && (
                  <div className="h-48 overflow-hidden">
                    <img src={n.imagen} alt={n.titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                )}
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <span className="text-xs text-gray-400">{n.fecha}</span>
                  <h3 className="font-bold text-gray-900 text-base group-hover:text-blue-600 transition-colors">{n.titulo}</h3>
                  <p className="text-gray-500 text-sm flex-1">{n.resumen}</p>
                  <span className="text-sm font-semibold mt-2" style={{ color: COLOR }}>Leer más →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer id="contacto" className="bg-gray-900 text-white py-12">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <img src="/img/Argentina Comparte.png" alt="Argentina Comparte" className="h-16 object-contain mb-4" />
            <p className="text-gray-400 text-sm">Cuando Argentina comparte, Latinoamérica avanza.</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4" style={{ color: COLOR_LIGHT }}>Explora</h3>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#historia" className="hover:text-white transition-colors">Quiénes somos</a></li>
              <li><a href="#mision" className="hover:text-white transition-colors">Programa Edifica</a></li>
              <li><a href="#noticias" className="hover:text-white transition-colors">Noticias</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4" style={{ color: COLOR_LIGHT }}>Red Latinoamérica</h3>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">← Latinoamérica Comparte</Link></li>
              <li><Link href="/colombia" className="hover:text-white transition-colors">Colombia Comparte</Link></li>
              <li><Link href="/ecuador" className="hover:text-white transition-colors">Ecuador Comparte</Link></li>
              <li><Link href="/chile" className="hover:text-white transition-colors">Chile Comparte</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Argentina Comparte · Red Latinoamérica Comparte. Todos los derechos reservados.
        </div>
      </footer>

    </main>
  );
}
