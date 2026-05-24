"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { XIcon, MenuIcon, ChevronRightIcon, PhoneIcon, MailIcon } from "@/components/icons";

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
      <span className="text-5xl font-black" style={{ color: "#790d7f" }}>{count}</span>
      <span className="text-gray-600 text-sm max-w-[160px]">{label}</span>
    </div>
  );
}

/* ─── NAVBAR COLOMBIA ─── */
function NavbarColombia() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Inicio", href: "#inicio" },
    { label: "Sobre nosotros", href: "#historia" },
    { label: "Programa Edifica", href: "https://colombiacomparte.com/programa-edifica/", external: true },
    { label: "Top Speakers", href: "https://colombiacomparte.com/shows-y-conferencias/", external: true },
    { label: "Noticias", href: "#noticias" },
    { label: "Contacto", href: "#contacto" },
  ];
  return (
    <nav className="fixed top-0 w-full z-50 shadow-lg bg-white">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        <Link href="/colombia">
          <img src="/img/colombia-comparte.png" alt="Colombia Comparte" className="h-12 w-auto object-contain" />
        </Link>
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            l.external
              ? <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                  className="text-gray-700 text-sm font-semibold hover:text-purple-700 transition-colors">{l.label}</a>
              : <a key={l.href} href={l.href}
                  className="text-gray-700 text-sm font-semibold hover:text-purple-700 transition-colors">{l.label}</a>
          ))}
          <a href="https://checkout.bold.co/payment/LNK_Z48LF520TB" target="_blank" rel="noopener noreferrer"
            className="text-white text-sm font-bold px-5 py-2 rounded-full transition-all hover:brightness-110"
            style={{ backgroundColor: "#790d7f" }}>
            Donaciones
          </a>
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
        </div>
      )}
    </nav>
  );
}

/* ─── HERO SLIDER ─── */
const slides = [
  {
    titulo: "Creamos oportunidades reales",
    subtitulo: "para que personas y familias vuelvan a ser productivas.",
    badge: "EDIFICA — El programa de emprendimiento que transforma sueños en negocios sostenibles",
    cta: { label: "Quiero emprender", href: "https://colombiacomparte.com/programa-edifica/" },
  },
  {
    titulo: "Bienestar dentro y fuera de la empresa",
    subtitulo: "Acompañamos a las organizaciones fortaleciendo cultura, liderazgo y productividad humana.",
    badge: "",
    cta: { label: "Quiero más información", href: "mailto:Eduardodelcastillo@colombiacomparte.com" },
  },
  {
    titulo: "Más que ayuda,",
    subtitulo: "brindamos esperanza y oportunidades para un mañana más brillante y sostenible.",
    badge: "",
    cta: { label: "Conócenos", href: "#historia" },
  },
];

function HeroColombia() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);
  const s = slides[current];
  return (
    <section id="inicio" className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center"
        style={{backgroundImage: "url('/img/BOGOTA.jpg')" }} />
      <div className="absolute inset-0"
        style={{ background: "linear-gradient(165deg, rgba(121,13,127,0.82) 0%, rgba(155,93,229,0.75) 50%, rgba(74,144,217,0.7) 100%)" }} />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {s.badge && (
          <span className="inline-block mb-4 text-xs font-bold text-white bg-white/20 px-4 py-2 rounded-full">{s.badge}</span>
        )}
        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">{s.titulo}</h1>
        <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl mx-auto">{s.subtitulo}</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href={s.cta.href}
            className="flex items-center gap-2 bg-white font-bold px-8 py-3 rounded-full hover:bg-purple-100 transition-all duration-200"
            style={{ color: "#790d7f" }}>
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

const testimonios = [
  { nombre: "Martha Rivadeneira", foto: "https://colombiacomparte.com/wp-content/uploads/2024/07/DSC09552-1-copia-scaled.jpg", video: "https://www.youtube.com/watch?v=7BJ5L3cTFn8" },
  { nombre: "Viviana Lobo", foto: "https://colombiacomparte.com/wp-content/uploads/2024/07/DSC03306.jpg", video: "https://www.youtube.com/shorts/kCSqL6XGKtA" },
  { nombre: "Diana Galindo", foto: "https://colombiacomparte.com/wp-content/uploads/2024/07/DSC095521.png", video: "https://www.youtube.com/watch?v=p-aPQsSSj1E&t=1s" },
  { nombre: "Nelly Pantoja", foto: "https://colombiacomparte.com/wp-content/uploads/2024/07/DSC095522.png", video: "https://www.youtube.com/watch?v=ViuC7g0KcgY" },
  { nombre: "Kelly Díaz", foto: "https://colombiacomparte.com/wp-content/uploads/2024/07/DSC095524.png", video: "https://www.youtube.com/shorts/LLQaeVetINI" },
  { nombre: "Jenny Muñoz", foto: "https://colombiacomparte.com/wp-content/uploads/2024/07/DSC095525.png", video: "https://www.youtube.com/watch?v=7CyvlbKqcPk" },
  { nombre: "Sandra Hernández", foto: "https://colombiacomparte.com/wp-content/uploads/2024/07/DSC095526.png", video: "https://www.youtube.com/watch?v=-_B9pBtaJMI" },
];

const noticias = [
  {
    titulo: "¡Nuevos speakers se unen a nuestro portafolio de conferencistas!",
    resumen: "Nos complace anunciar la incorporación de dos destacados profesionales a nuestro portafolio de conferencistas.",
    href: "https://colombiacomparte.com/2024/06/11/nuevos-speakers-se-unen-a-nuestro-portafolio-de-conferencistas/",
    imagen: "",
    fecha: "Jun 2024",
  },
  {
    titulo: "¡Inicia el segundo programa de altos estudios EDIFICA 2024!",
    resumen: "El mes de abril dio inicio al segundo programa de Altos Estudios en Emprendimiento EDIFICA 2024.",
    href: "https://colombiacomparte.com/2024/06/11/inicia-el-segundo-programa-de-altos-estudios-edifica-2024/",
    imagen: "",
    fecha: "Jun 2024",
  },
  {
    titulo: "Colombia Comparte participó en la Semana del Talento 2024",
    resumen: "En un evento lleno de inspiración, Colombia Comparte participó en la Semana del Talento 2024, elevando la productividad nacional.",
    href: "https://colombiacomparte.com/2024/02/22/colombia-comparte-participo-en-la-semana-del-talento-2024-elevando-la-productividad-nacional/",
    imagen: "https://colombiacomparte.com/wp-content/uploads/2024/02/evento-580x435.png",
    fecha: "Feb 2024",
  },
  {
    titulo: "Inicia el primer programa EDIFICA 2024",
    resumen: "¡Grandes noticias para Colombia! El 22 de enero marcó el comienzo del primer programa de Altos Estudios.",
    href: "https://colombiacomparte.com/2024/01/22/inicia-el-primer-programa-edifica-2024/",
    imagen: "https://colombiacomparte.com/wp-content/uploads/2023/08/Edifica_logo-03-580x435.png",
    fecha: "Ene 2024",
  },
];

/* ══════════════════════════════════════════
   PÁGINA PRINCIPAL
══════════════════════════════════════════ */
export default function ColombiaPage() {
  return (
    <main className="font-sans">
      <NavbarColombia />
      <HeroColombia />

      {/* ── A QUIÉNES APOYAMOS ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-4" style={{ color: "#790d7f" }}>
            A quiénes apoyamos
          </h2>
          <p className="text-center text-gray-500 mb-14 max-w-2xl mx-auto">
            En <strong>Colombia Comparte</strong> impulsamos el progreso humano y productivo dentro y fuera de la empresa.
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
      style={{ color: "#790d7f" }}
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
      <section className="py-16" style={{ background: "linear-gradient(135deg, #9b5de5, #790d7f)" }}>
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Nuestra misión en acción</h2>
          <p className="text-white/80 mb-10">
            En la Fundación Colombia Comparte, nuestra labor se sustenta en tres pilares fundamentales:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { titulo: "Programa EDIFICA", desc: "Altos estudios en emprendimiento", href: "https://colombiacomparte.com/nuestra-mision-en-accion/#edifica" },
              { titulo: "Coaches certificados", desc: "Desarrollo integral de la persona", href: "https://colombiacomparte.com/nuestra-mision-en-accion/#coaching" },
              { titulo: "Apoyo espiritual", desc: "Fortaleza interna y propósito", href: "https://colombiacomparte.com/nuestra-mision-en-accion/#espiritual" },
            ].map((item) => (
              <a key={item.titulo} href={item.href} target="_blank" rel="noopener noreferrer"
                className="bg-white/10 border border-white/20 rounded-2xl p-6 text-white hover:bg-white/20 transition-all">
                <h3 className="font-bold text-lg mb-2">{item.titulo}</h3>
                <p className="text-white/70 text-sm">{item.desc}</p>
              </a>
            ))}
          </div>
          <a href="https://colombiacomparte.com/nuestra-mision-en-accion/" target="_blank" rel="noopener noreferrer"
            className="inline-block bg-white font-bold px-8 py-3 rounded-full hover:bg-purple-100 transition-all"
            style={{ color: "#790d7f" }}>
            Conócenos
          </a>
        </div>
      </section>

      {/* ── HISTORIA ── */}
      <section id="historia" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-10" style={{ color: "#790d7f" }}>
            NUESTRA HISTORIA
          </h2>
          <div className="bg-white rounded-2xl shadow-sm p-10 text-gray-700 leading-relaxed space-y-4">
            <p>Colombia Comparte nació de una historia real. Una historia de <strong>pérdida, fe y reconstrucción</strong>.</p>
            <p>Sus cofundadores, <strong>Carolina Ruiz Herrera</strong> y <strong>Eduardo Del Castillo</strong>, vivieron en carne propia lo que significa perderlo todo y aún así levantarse.</p>
            <p><em>Descubrieron algo poderoso:</em> cuando una persona vuelve a sentirse productiva, vuelve a vivir.</p>
            <p>Guiados por Dios y por un profundo deseo de servir, crearon una organización para acompañar a quienes enfrentan la llamada pobreza oculta: personas y familias que, a pesar de su esfuerzo, vieron quebrarse su estabilidad emocional, económica y profesional.</p>
            <p>Durante <strong>10 años</strong>, Colombia Comparte ha acompañado a miles de personas a reencontrar su propósito productivo y a reconstruir su vida desde el emprendimiento.</p>
            <p>Hoy, somos una organización social autosostenible que impulsa:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-600 pl-2">
              <li>Emprendimiento con propósito</li>
              <li>Bienestar empresarial</li>
              <li>Cultura organizacional</li>
              <li>Liderazgo humano</li>
              <li>Productividad sostenible</li>
            </ul>
            <p className="font-semibold pt-2" style={{ color: "#790d7f" }}>
              Cuando una persona se transforma, su familia cambia. Y cuando las familias están bien, las empresas prosperan.
            </p>
          </div>
        </div>
      </section>

      {/* ── IMPACTO ── */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-14" style={{ color: "#790d7f" }}>
            Nuestro Impacto
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            <StatCard numero={1200} label="Personas y familias en su reconstrucción productiva" />
            <StatCard numero={70} label="Empresas comprometidas con su gente" />
            <StatCard numero={65} label="Mentores y voluntarios al servicio del propósito" />
            <StatCard numero={10} label="Años transformando vidas y culturas" />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIOS ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-12" style={{ color: "#790d7f" }}>
            Testimonios
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {testimonios.map((t) => (
              <a key={t.nombre} href={t.video} target="_blank" rel="noopener noreferrer"
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all">
                <img src={t.foto} alt={t.nombre} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4">
                  <span className="text-white font-bold text-sm">{t.nombre}</span>
                  <span className="text-white/70 text-xs mt-1 flex items-center gap-1">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
                    Ver testimonio
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── BANNER EMPRENDEDORES ── */}
      <section className="py-16 text-white text-center" style={{ background: "linear-gradient(135deg, #790d7f, #9b5de5)" }}>
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-4">Conoce a los emprendedores de Colombia Comparte</h2>
          <p className="text-white/80 mb-8">Personas que transformaron su historia y hoy inspiran a otros.</p>
          <a href="https://colombiacomparte.com/portafolio-emprendedores/" target="_blank" rel="noopener noreferrer"
            className="inline-block bg-white font-bold px-8 py-3 rounded-full hover:bg-purple-100 transition-all"
            style={{ color: "#790d7f" }}>
            Directorio de Emprendedores
          </a>
        </div>
      </section>

      {/* ── NOTICIAS ── */}
      <section id="noticias" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-4xl md:text-5xl font-black" style={{ color: "#790d7f" }}>Noticias</h2>
            <a href="https://colombiacomparte.com/noticias/" target="_blank" rel="noopener noreferrer"
              className="text-sm font-bold hover:underline" style={{ color: "#790d7f" }}>
              Ver más →
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {noticias.map((n) => (
              <a key={n.titulo} href={n.href} target="_blank" rel="noopener noreferrer"
                className="group bg-gray-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                {n.imagen && (
                  <div className="h-48 overflow-hidden">
                    <img src={n.imagen} alt={n.titulo} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                )}
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <span className="text-xs text-gray-400">{n.fecha}</span>
                  <h3 className="font-bold text-gray-900 text-base group-hover:text-purple-700 transition-colors">{n.titulo}</h3>
                  <p className="text-gray-500 text-sm flex-1">{n.resumen}</p>
                  <span className="text-sm font-semibold mt-2" style={{ color: "#790d7f" }}>Leer más →</span>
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
            <img src="/img/colombia-comparte.png" alt="Colombia Comparte" className="h-16 object-contain mb-4" />
            <p className="text-gray-400 text-sm">Cuando un país comparte, Latinoamérica avanza.</p>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4" style={{ color: "#c084fc" }}>Explora</h3>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              <li><a href="#inicio" className="hover:text-white transition-colors">Inicio</a></li>
              <li><a href="#historia" className="hover:text-white transition-colors">Quiénes somos</a></li>
              <li><a href="https://colombiacomparte.com/programa-edifica/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Programa Edifica</a></li>
              <li><a href="https://colombiacomparte.com/shows-y-conferencias/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Top Speakers</a></li>
              <li><a href="#noticias" className="hover:text-white transition-colors">Noticias</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4" style={{ color: "#c084fc" }}>Contáctanos</h3>
            <ul className="flex flex-col gap-2 text-gray-400 text-sm">
              <li className="flex items-center gap-2"><PhoneIcon size={14} /> (+57) 321 230 2138</li>
              <li className="flex items-center gap-2"><PhoneIcon size={14} /> (+57) 316 467 3087</li>
              <li className="flex items-center gap-2"><MailIcon size={14} /> comunicaciones@colombiacomparte.com</li>
            </ul>
            <div className="flex flex-wrap gap-3 mt-6">
              {[
                { href: "https://www.facebook.com/Ccomparte", label: "Facebook" },
                { href: "https://www.instagram.com/ccomparte/", label: "Instagram" },
                { href: "https://www.tiktok.com/@colombia_comparte", label: "TikTok" },
                { href: "https://www.youtube.com/channel/UCUF87CDCgtl2RSug-Jeqmig", label: "YouTube" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                  className="text-xs text-gray-400 hover:text-white transition-colors">{s.label}</a>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Colombia Comparte. Todos los derechos reservados.
        </div>
      </footer>

    </main>
  );
}
