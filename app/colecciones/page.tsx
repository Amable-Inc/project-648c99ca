import Link from "next/link";

export default function ColeccionesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-black">
      {/* Header */}
      <header className="border-b border-amber-900/30 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🐆</span>
            <span className="text-xl font-bold text-amber-500">PUMAWARI</span>
          </Link>
          <nav>
            <Link
              href="/"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              Inicio
            </Link>
          </nav>
        </div>
      </header>

      {/* Contenido */}
      <main className="container mx-auto px-6 py-16">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-5xl font-bold text-white">
            Nuestras Colecciones
          </h1>
          <p className="text-xl text-zinc-400">
            Explora el sabor auténtico de los Andes
          </p>
        </div>

        {/* Grid de Colecciones */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Colección Pacha */}
          <Link href="/colecciones/pacha">
            <div className="group relative overflow-hidden rounded-2xl bg-zinc-800 shadow-xl transition-all hover:scale-105 hover:shadow-2xl">
              <div className="aspect-[4/3] w-full">
                <img
                  src="https://images.unsplash.com/photo-1608270586620-248524c67de9?q=80&w=2070"
                  alt="Colección Pacha"
                  className="h-full w-full object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h2 className="mb-2 text-3xl font-bold text-white">
                  Pacha
                </h2>
                <p className="mb-1 text-sm text-amber-400">Los Tres Mundos</p>
                <p className="text-sm text-zinc-300">
                  Hanan Pacha · Kay Pacha · Ukhu Pacha
                </p>
                <p className="mt-3 text-xs text-zinc-400">
                  9 variedades artesanales
                </p>
              </div>
            </div>
          </Link>

          {/* Próximamente - Colección 2 */}
          <div className="relative overflow-hidden rounded-2xl bg-zinc-800/50 shadow-xl">
            <div className="aspect-[4/3] w-full">
              <img
                src="https://images.unsplash.com/photo-1535958636474-b021ee887b13?q=80&w=2070"
                alt="Próximamente"
                className="h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                <div className="text-center">
                  <p className="text-2xl font-bold text-zinc-500">
                    Próximamente
                  </p>
                  <p className="mt-2 text-sm text-zinc-600">
                    Nueva colección
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Próximamente - Colección 3 */}
          <div className="relative overflow-hidden rounded-2xl bg-zinc-800/50 shadow-xl">
            <div className="aspect-[4/3] w-full">
              <img
                src="https://images.unsplash.com/photo-1618885472179-5e474019f2a9?q=80&w=2070"
                alt="Próximamente"
                className="h-full w-full object-cover opacity-30"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/70">
                <div className="text-center">
                  <p className="text-2xl font-bold text-zinc-500">
                    Próximamente
                  </p>
                  <p className="mt-2 text-sm text-zinc-600">
                    Nueva colección
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
