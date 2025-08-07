'use client';

import { siteConfig } from '@/config/siteConfig';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo + nombre */}
        <Link href="/" className="flex items-center gap-2 text-blue-800 font-bold text-xl md:text-2xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 md:h-7 md:w-7 text-blue-700"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 2v20m6-10H6" />
          </svg>
          {siteConfig.churchName}
        </Link>

        {/* Navegación */}
        <nav className="space-x-4 md:space-x-6 text-sm md:text-base font-medium text-blue-700">
          <Link href="/">Inicio</Link>
          <Link href="/about">Nosotros</Link>
          <Link href="/services">Servicios</Link>
          <Link href="/events">Eventos</Link>
          <Link href="/media">Media</Link>
          <Link href="/contact">Contacto</Link>
        </nav>
      </div>
    </header>
  );
}
