import Image from "next/image";

const equipo = [
  {
    nombre: "Carolina Ruiz",
    cargo: "Cofundadora y CEO para Latinoamérica Comparte",
    foto: "/img/carolinaruiz.jpg",
  },
  {
    nombre: "Marcela Moreno",
    cargo: "Directora de Relacionamiento para Colombia y Latinoamérica",
    foto: "/img/marcelamoreno.jpg",
  },
  {
    nombre: "Eduardo Del Castillo",
    cargo: "Cofundador y Vicepresidente Comercial para Latinoamérica Comparte",
    foto: "/img/eduardodelcastillo.jpeg",
  },
];

export default function Equipo() {
  return (
    <section id="equipo" className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto px-6">

        <h2
          className="text-4xl md:text-5xl font-black text-center mb-12"
          style={{ color: "#790d7f" }}
        >
          Nuestro Equipo
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {equipo.map((miembro) => (
            <div
              key={miembro.nombre}
              className="flex flex-col items-center text-center bg-white rounded-2xl shadow-md p-8 gap-4"
            >
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4"
                style={{ borderColor: "#790d7f" }}
              >
                <Image
                  src={miembro.foto}
                  alt={miembro.nombre}
                  fill
                  className="object-cover"
                />
              </div>

              <div>
                <p className="font-bold text-lg text-gray-800">{miembro.nombre}</p>
                <p className="text-sm text-gray-500 mt-1">{miembro.cargo}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
