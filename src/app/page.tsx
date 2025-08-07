'use client';

import './globals.css';
import Header from '@components/Header';

import { useEffect, useState } from 'react';

const API_KEY = 'ec1dad6d31f3c543f20c0788b5c70e71';
const BIBLE_ID = '592420522e16049f-01'; // RVC

// Lista de IDs válidos de versículos
const versiculosIds = [
  "GEN.1.1", "GEN.1.3", "EXO.14.14", "LEV.19.18", "NUM.6.24", "DEU.6.5", "JOS.1.9", "1SA.16.7", "2SA.22.31", "1KI.8.61",
  "2KI.6.16", "1CH.16.11", "2CH.7.14", "JOB.19.25", "PSA.1.1", "PSA.23.1", "PSA.27.1", "PSA.34.8", "PSA.46.1", "PSA.51.10",
  "PSA.91.1", "PSA.119.105", "PRO.3.5", "PRO.4.23", "PRO.17.17", "ECC.3.1", "ISA.9.6", "ISA.26.3", "ISA.40.31", "ISA.41.10",
  "ISA.53.5", "JER.29.11", "LAM.3.22", "EZE.36.26", "DAN.3.17", "HOS.6.6", "JON.2.2", "MIC.6.8", "HAB.3.19", "ZEP.3.17",
  "MAT.5.14", "MAT.5.16", "MAT.6.33", "MAT.11.28", "MAT.22.37", "MAT.28.19", "MRK.10.27", "MRK.12.30", "LUK.1.37", "LUK.6.31",
  "LUK.11.9", "LUK.23.34", "JHN.1.1", "JHN.3.16", "JHN.8.12", "JHN.10.10", "JHN.11.25", "JHN.14.6", "JHN.15.5", "ACT.1.8",
  "ACT.2.21", "ACT.16.31", "ROM.1.16", "ROM.3.23", "ROM.5.8", "ROM.6.23", "ROM.8.1", "ROM.8.28", "ROM.10.9", "ROM.12.2",
  "1CO.10.13", "1CO.13.4", "2CO.5.17", "2CO.12.9", "GAL.2.20", "GAL.5.22", "EPH.2.8", "EPH.4.32", "PHI.1.6", "PHI.2.3",
  "PHI.4.6", "PHI.4.13", "COL.3.2", "COL.3.23", "1TH.5.16", "2TI.1.7", "2TI.3.16", "HEB.4.12", "HEB.10.23", "HEB.11.1",
  "HEB.13.5", "JAM.1.2", "JAM.1.5", "JAM.4.7", "1PE.2.9", "1PE.3.15", "1PE.5.7", "1JN.1.9", "1JN.4.8", "1JN.4.19", "REV.3.20",
  "REV.21.4",

  // Versículos adicionales por capítulo para completar 200
  "GEN.1.2", "GEN.1.4", "GEN.2.1", "GEN.2.2", "GEN.3.1", "GEN.3.2", "GEN.4.1", "GEN.4.2", "GEN.5.1", "GEN.5.2",
  "EXO.1.1", "EXO.1.2", "EXO.2.1", "EXO.2.2", "EXO.3.1", "EXO.3.2", "EXO.4.1", "EXO.4.2", "EXO.5.1", "EXO.5.2",
  "PSA.1.2", "PSA.1.3", "PSA.2.1", "PSA.2.2", "PSA.3.1", "PSA.3.2", "PSA.4.1", "PSA.4.2", "PSA.5.1", "PSA.5.2",
  "PRO.1.1", "PRO.1.2", "PRO.2.1", "PRO.2.2", "PRO.3.1", "PRO.3.2", "PRO.4.1", "PRO.4.2", "PRO.5.1", "PRO.5.2",
  "ISA.1.1", "ISA.1.2", "ISA.2.1", "ISA.2.2", "ISA.3.1", "ISA.3.2", "ISA.4.1", "ISA.4.2", "ISA.5.1", "ISA.5.2",
  "MAT.1.1", "MAT.1.2", "MAT.2.1", "MAT.2.2", "MAT.3.1", "MAT.3.2", "MAT.4.1", "MAT.4.2", "MAT.5.1", "MAT.5.2",
  "JHN.1.2", "JHN.1.3", "JHN.2.1", "JHN.2.2", "JHN.3.1", "JHN.3.2", "JHN.4.1", "JHN.4.2", "JHN.5.1", "JHN.5.2",
  "ROM.1.1", "ROM.1.2", "ROM.2.1", "ROM.2.2", "ROM.3.1", "ROM.3.2", "ROM.4.1", "ROM.4.2", "ROM.5.1", "ROM.5.2",
  "1CO.1.1", "1CO.1.2", "1CO.2.1", "1CO.2.2", "1CO.3.1", "1CO.3.2", "1CO.4.1", "1CO.4.2", "1CO.5.1", "1CO.5.2",
  "PHI.1.1", "PHI.1.2", "PHI.2.1", "PHI.2.2", "PHI.3.1", "PHI.3.2", "PHI.4.1", "PHI.4.2", "COL.1.1", "COL.1.2",
  "1TH.1.1", "1TH.1.2", "1TH.2.1", "1TH.2.2", "1TH.3.1", "1TH.3.2", "1TH.4.1", "1TH.4.2", "1TH.5.1", "1TH.5.2"
];

export default function Home() {
  const [versiculo, setVersiculo] = useState<{ reference: string; content: string } | null>(null);

  useEffect(() => {
    const randomId = versiculosIds[Math.floor(Math.random() * versiculosIds.length)];

    fetch(`https://api.scripture.api.bible/v1/bibles/${BIBLE_ID}/verses/${randomId}`, {
      headers: { 'api-key': API_KEY },
    })
      .then((res) => res.json())
      .then((data) => {
        setVersiculo({
          reference: data.data.reference,
          content: data.data.content.replace(/<[^>]+>/g, ''),
        });
      });
  }, []);

  return (
    <main className="bg-gradient-to-b from-white to-blue-50 min-h-screen px-4 md:px-10 py-10">
      {/* Hero */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-4">Bienvenido a Iglesia Esperanza Viva</h1>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto">
          Una comunidad cristiana centrada en el amor de Dios, la enseñanza bíblica y el crecimiento espiritual.
        </p>
      </section>

      {/* Versículo */}
      {versiculo && (
        <section className="bg-white max-w-3xl mx-auto p-6 rounded-lg shadow mb-16 text-center">
          <h2 className="text-2xl font-semibold text-blue-700 mb-3">Versículo del día</h2>
          <p className="text-gray-800 italic text-lg mb-2">“{versiculo.content}”</p>
          <span className="text-blue-600 font-medium">{versiculo.reference}</span>
        </section>
      )}

      {/* Nuestra visión */}
      <section className="max-w-5xl mx-auto mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-3xl font-bold text-blue-800 mb-4">Nuestra visión</h2>
          <p className="text-gray-700 leading-relaxed">
            Ser una iglesia que transforma vidas a través del evangelio de Jesucristo, guiando a las personas a una
            relación auténtica con Dios, fomentando el amor, el servicio y la esperanza en todas las generaciones.
          </p>
        </div>
        <div className="bg-blue-100 p-6 rounded-lg shadow text-center">
          <h3 className="text-xl font-semibold mb-2 text-blue-800">Valores</h3>
          <ul className="text-gray-700 space-y-2">
            <li>❤️ Amor por Dios y por los demás</li>
            <li>📖 Enseñanza Bíblica fiel</li>
            <li>🤝 Comunidad y unidad</li>
            <li>🙏 Oración constante</li>
            <li>🕊️ Servicio con humildad</li>
          </ul>
        </div>
      </section>

      {/* Horarios */}
      <section className="bg-white max-w-4xl mx-auto p-6 rounded-lg shadow mb-20 text-center">
        <h2 className="text-2xl font-bold text-blue-800 mb-3">Horarios de culto</h2>
        <ul className="text-gray-700 space-y-2">
          <li>🕊️ Domingo: 10:00 a.m. & 12:00 p.m.</li>
          <li>🙏 Miércoles: 7:00 p.m. – Noche de oración</li>
          <li>📖 Viernes: 6:30 p.m. – Estudio bíblico</li>
        </ul>
      </section>

      {/* Llamado a la acción */}
      <section className="text-center mb-16">
        <h2 className="text-2xl font-semibold text-blue-800 mb-2">¿Primera vez con nosotros?</h2>
        <p className="text-gray-700 mb-4">Nos encantaría conocerte y ayudarte a dar tus primeros pasos en la fe.</p>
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