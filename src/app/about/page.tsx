export default function AboutPage() {
  return (
    <main className="min-h-screen px-4 md:px-10 py-12 bg-gradient-to-b from-white to-blue-50">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">¿Quiénes somos?</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Somos una comunidad cristiana enfocada en vivir el evangelio de Jesucristo, compartiendo su amor, verdad y
          esperanza con cada persona que cruza nuestras puertas. Nuestra fe está centrada en la Palabra de Dios, y nuestra
          pasión es ver vidas transformadas por su poder.
        </p>
      </section>

      {/* Misión */}
      <section className="bg-white max-w-5xl mx-auto mb-12 p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-blue-800 mb-2">Nuestra misión</h2>
        <p className="text-gray-700">
          Guiar a las personas a una relación viva con Jesucristo, discipular creyentes y formar una iglesia que impacte
          su comunidad a través del amor, el servicio y la enseñanza bíblica.
        </p>
      </section>

      {/* Visión */}
      <section className="bg-white max-w-5xl mx-auto mb-12 p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold text-blue-800 mb-2">Nuestra visión</h2>
        <p className="text-gray-700">
          Ser una iglesia que inspira esperanza, sana corazones, fortalece familias y levanta nuevas generaciones que
          viven conforme al corazón de Dios.
        </p>
      </section>

      {/* Pilares */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center mt-16">
        {[
          { icon: "🙏", title: "Fe", desc: "Vivimos por fe, confiando plenamente en Dios." },
          { icon: "🤝", title: "Comunidad", desc: "Nos apoyamos, amamos y servimos como familia." },
          { icon: "📖", title: "Palabra", desc: "La Biblia guía cada área de nuestra vida." },
        ].map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-xl font-semibold text-blue-800 mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="text-center mt-20">
        <h2 className="text-2xl font-bold text-blue-800 mb-2">¡Te invitamos a conocernos!</h2>
        <p className="text-gray-700 mb-4">
          Ven y experimenta el amor de Dios junto a nosotros. Hay un lugar para ti en nuestra familia.
        </p>
        <a
          href="/contact"
          className="inline-block bg-blue-700 text-white px-6 py-3 rounded-lg text-lg hover:bg-blue-800 transition"
        >
          Contáctanos
        </a>
      </section>
    </main>
  );
}
