import Link from "next/link";

// Tipos de datos
interface Beer {
  name: string;
  type: string;
  description: string;
  price: number;
  abv: string;
  image: string;
}

interface Line {
  name: string;
  title: string;
  description: string;
  beers: Beer[];
}

// Datos de las líneas
const lines: Line[] = [
  {
    name: "Hanan Pacha",
    title: "Hanan Pacha - El Mundo de Arriba",
    description: "Cervezas celestiales inspiradas en el mundo superior andino",
    beers: [
      {
        name: "Cielo Dorado",
        type: "Golden Ale",
        description: "Cerveza dorada y ligera con notas cítricas",
        price: 22,
        abv: "5.2%",
        image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?q=80&w=400",
      },
      {
        name: "Luz Andina",
        type: "Pale Ale",
        description: "Refrescante con toques florales y herbales",
        price: 24,
        abv: "5.8%",
        image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?q=80&w=400",
      },
      {
        name: "Cóndor Imperial",
        type: "IPA",
        description: "IPA robusta con lúpulos de altura",
        price: 26,
        abv: "6.5%",
        image: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?q=80&w=400",
      },
    ],
  },
  {
    name: "Kay Pacha",
    title: "Kay Pacha - El Mundo de Aquí",
    description: "Cervezas terrenales que celebran nuestro presente",
    beers: [
      {
        name: "Tierra Roja",
        type: "Red Ale",
        description: "Cerveza ámbar con carácter maltoso",
        price: 23,
        abv: "5.5%",
        image: "https://images.unsplash.com/photo-1612528443702-f6741f70a049?q=80&w=400",
      },
      {
        name: "Maíz Sagrado",
        type: "Corn Ale",
        description: "Elaborada con maíz morado andino",
        price: 25,
        abv: "5.0%",
        image: "https://images.unsplash.com/photo-1600699518550-c5b6c9c8c20f?q=80&w=400",
      },
      {
        name: "Pachamama",
        type: "Brown Ale",
        description: "Cerveza oscura con sabores a caramelo y nuez",
        price: 24,
        abv: "5.9%",
        image: "https://images.unsplash.com/photo-1623637211485-de9ca5133e87?q=80&w=400",
      },
    ],
  },
  {
    name: "Ukhu Pacha",
    title: "Ukhu Pacha - El Mundo de Abajo",
    description: "Cervezas profundas y misteriosas del inframundo andino",
    beers: [
      {
        name: "Noche Profunda",
        type: "Stout",
        description: "Stout intenso con notas de café y chocolate",
        price: 26,
        abv: "6.8%",
        image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=400",
      },
      {
        name: "Obsidiana",
        type: "Porter",
        description: "Porter oscuro con toques ahumados",
        price: 25,
        abv: "6.2%",
        image: "https://images.unsplash.com/photo-1569440097337-c4d39c87858c?q=80&w=400",
      },
      {
        name: "Sombra del Puma",
        type: "Black IPA",
        description: "IPA oscura con amargor equilibrado",
        price: 27,
        abv: "7.0%",
        image: "https://images.unsplash.com/photo-1550430872-440bd46d6a7e?q=80&w=400",
      },
    ],
  },
];

export default function PachaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-900 to-black">
      {/* Header */}
      <header className="border-b border-amber-900/30 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🐆</span>
            <span className="text-xl font-bold text-amber-500">PUMAWARI</span>
          </Link>
          <nav className="flex gap-6">
            <Link
              href="/colecciones"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              Colecciones
            </Link>
            <Link
              href="/"
              className="text-zinc-400 transition-colors hover:text-white"
            >
              Inicio
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-amber-900/30 bg-black">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=2070"
            alt="Andes"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container relative mx-auto px-6 py-20 text-center">
          <h1 className="mb-4 text-6xl font-bold text-white">
            Colección Pacha
          </h1>
          <p className="text-2xl italic text-amber-400">Los Tres Mundos</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300">
            Un viaje a través de la cosmovisión andina en tres líneas de
            cerveza artesanal: el mundo superior, el mundo terrenal y el mundo
            subterráneo.
          </p>
        </div>
      </section>

      {/* Oferta Especial */}
      <section className="border-b border-amber-900/30 bg-gradient-to-r from-amber-900/20 to-amber-700/20 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl border-2 border-amber-600 bg-black/50 p-8 backdrop-blur-sm md:flex-row">
            <div className="flex-1 text-center md:text-left">
              <div className="mb-2 inline-block rounded-full bg-amber-600 px-4 py-1 text-sm font-bold text-white">
                OFERTA ESPECIAL
              </div>
              <h2 className="mb-2 text-3xl font-bold text-white">
                Pack Completo Pacha
              </h2>
              <p className="text-zinc-300">
                Lleva las 9 cervezas de la colección completa
              </p>
            </div>
            <div className="text-center">
              <p className="mb-2 text-sm text-zinc-400 line-through">
                S/ 225.00
              </p>
              <p className="mb-4 text-5xl font-bold text-amber-400">
                S/ 150
              </p>
              <button className="rounded-full bg-amber-600 px-8 py-3 font-semibold text-white transition-all hover:bg-amber-700 hover:scale-105">
                Añadir al carrito
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Líneas de Cerveza */}
      <main className="container mx-auto px-6 py-16">
        {lines.map((line, lineIndex) => (
          <section key={line.name} className={lineIndex > 0 ? "mt-20" : ""}>
            <div className="mb-10">
              <h2 className="mb-3 text-4xl font-bold text-white">
                {line.title}
              </h2>
              <p className="text-lg text-zinc-400">{line.description}</p>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {line.beers.map((beer) => (
                <div
                  key={beer.name}
                  className="group overflow-hidden rounded-2xl bg-zinc-800/50 shadow-xl transition-all hover:scale-105 hover:bg-zinc-800"
                >
                  <div className="aspect-square w-full overflow-hidden">
                    <img
                      src={beer.image}
                      alt={beer.name}
                      className="h-full w-full object-cover transition-transform group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <div className="mb-2 flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-bold text-white">
                          {beer.name}
                        </h3>
                        <p className="text-sm text-amber-400">{beer.type}</p>
                      </div>
                      <span className="rounded-full bg-amber-600/20 px-3 py-1 text-sm font-semibold text-amber-400">
                        {beer.abv}
                      </span>
                    </div>
                    <p className="mb-4 text-sm text-zinc-400">
                      {beer.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-2xl font-bold text-white">
                        S/ {beer.price}
                      </p>
                      <button className="rounded-full bg-amber-600 px-6 py-2 text-sm font-semibold text-white transition-all hover:bg-amber-700">
                        Añadir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      {/* Footer */}
      <footer className="border-t border-amber-900/30 bg-black py-8">
        <div className="container mx-auto px-6 text-center text-zinc-500">
          <p className="mb-2 text-xl font-bold text-amber-500">PUMAWARI</p>
          <p className="text-sm italic">Forjado en la tierra</p>
          <p className="mt-4 text-xs">
            © 2024 Pumawari. Cerveza artesanal andina.
          </p>
        </div>
      </footer>
    </div>
  );
}
