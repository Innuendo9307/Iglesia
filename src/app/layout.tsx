import './globals.css';
import Header from '@components/Header';

export const metadata = {
  title: 'Iglesia Fuente de Salvación',
  description: 'Sitio oficial de la iglesia',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
