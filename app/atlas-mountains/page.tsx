import Link from "next/link";

const tours = [
  {
    title: "Imlil & Berber Villages",
    subtitle: "Discover Traditional Atlas Mountain Life",
    description:
      "Explore beautiful mountain villages, discover Berber culture and enjoy spectacular views of the High Atlas.",
    duration: "Full Day",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
    href: "/atlas-mountains/imlil-berber-villages",
  },
  {
    title: "Imnan Valley & Imlil",
    subtitle: "A Journey Through Authentic Mountain Valleys",
    description:
      "Walk through traditional villages, green valleys and breathtaking mountain landscapes.",
    duration: "1–2 Days",
    image:
      "https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1200",
    href: "/atlas-mountains/imnan-valley-imlil",
  },
  {
    title: "Azzaden Valley Trek",
    subtitle: "Explore the Hidden Side of the Atlas",
    description:
      "Discover Tizi Mzik, Tizi Oussem and the beautiful landscapes of the Azzaden Valley.",
    duration: "2–3 Days",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200",
    href: "/atlas-mountains/azzaden-valley",
  },
  {
    title: "Ouirgane & Tizian",
    subtitle: "Nature, Villages & Local Culture",
    description:
      "Enjoy peaceful mountain trails, traditional villages and the beautiful landscapes around Ouirgane.",
    duration: "1–2 Days",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    href: "/atlas-mountains/ouirgane-tizian",
  },
  {
    title: "Megdaz & Traditional Villages",
    subtitle: "Discover Morocco's Hidden Mountain Heritage",
    description:
      "Visit remarkable Amazigh villages and experience the authentic atmosphere of the High Atlas.",
    duration: "2–3 Days",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    href: "/atlas-mountains/megdaz-villages",
  },
  {
    title: "Atlas Mountain Biking",
    subtitle: "Ride Through the High Atlas",
    description:
      "Discover mountain trails and traditional villages on an exciting cycling adventure.",
    duration: "Half Day / Full Day",
    image:
      "https://images.unsplash.com/photo-1544191696-15693072b5a5?w=1200",
    href: "/atlas-mountains/atlas-mountain-biking",
  },
];

const whatsapp =
  "https://wa.me/212673785934?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20Atlas%20Mountains%20tours.";

export default function AtlasMountainsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="relative flex min-h-[430px] items-center justify-center overflow-hidden bg-gray-900 px-6 text-center">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2000')",
          }}
        />
        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 mx-auto max-w-3xl py-20 text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-white/80">
            Discover the High Atlas
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Atlas Mountains Morocco
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/90 md:text-lg">
            Discover spectacular mountain landscapes, authentic Berber
            villages and unforgettable adventures with local experiences.
          </p>
          <a
            href="#atlas-tours"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-3 font-semibold text-gray-900 transition hover:bg-gray-200"
          >
            Explore Our Tours
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-700">
            Our Mountain Experiences
          </p>
          <h2 className="text-3xl font-bold md:text-4xl">
            Explore the Atlas Mountains
          </h2>
          <p className="mt-5 leading-8 text-gray-600">
            Choose your experience and discover the beauty of Morocco's High
            Atlas. Each tour has its own dedicated page with full details,
            photos and itinerary.
          </p>
        </div>

        <div id="atlas-tours" className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour) => (
            <article
              key={tour.href}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <Link href={tour.href} className="block">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-semibold text-gray-900">
                    {tour.duration}
                  </span>
                </div>

                <div className="p-6">
                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-red-700">
                    Atlas Mountains
                  </p>
                  <h3 className="text-xl font-bold transition group-hover:text-red-700">
                    {tour.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-gray-500">
                    {tour.subtitle}
                  </p>
                  <p className="mt-4 min-h-[72px] text-sm leading-7 text-gray-600">
                    {tour.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <span className="font-semibold text-gray-900">
                      Discover Tour
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-red-700 text-xl text-white transition group-hover:bg-gray-900">
                      →
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-gray-950 px-6 py-16 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold md:text-4xl">
            Plan Your Atlas Mountains Adventure
          </h2>
          <p className="mt-5 leading-8 text-gray-300">
            Looking for a private mountain experience? Contact us and let us
            help you plan your journey.
          </p>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-red-700 px-8 py-4 font-semibold text-white transition hover:bg-red-800"
          >
            Contact Us on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
