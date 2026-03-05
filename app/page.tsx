import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Fondo de los Andes */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070"
          alt="Los Andes"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Contenido */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4">
        {/* Logo Circular */}
        <div className="mb-8 h-64 w-64 rounded-full bg-black p-4 shadow-2xl">
          <div className="flex h-full w-full items-center justify-center">
            <div className="text-center">
              <div className="mb-2 text-8xl">🐆</div>
              <p className="text-xl font-bold text-amber-500">PUMAWARI</p>
            </div>
          </div>
        </div>

        {/* Nombre y Slogan */}
        <h1 className="mb-4 text-6xl font-bold text-white md:text-7xl lg:text-8xl">
          PUMAWARI
        </h1>
        <p className="mb-12 text-2xl italic text-amber-400 md:text-3xl">
          Forjado en la tierra
        </p>

        {/* Botón para ver productos */}
        <Link
          href="/colecciones"
          className="rounded-full bg-amber-600 px-10 py-4 text-lg font-semibold text-white transition-all hover:bg-amber-700 hover:scale-105"
        >
          Descubre nuestras cervezas
        </Link>
      </div>
    </div>
  );
}
