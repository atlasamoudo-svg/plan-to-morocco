import Link from "next/link";

const categories = [
  {
    name: "Atlas Mountains",
    slug: "atlas-mountains",
    subtitle: "Nature & Adventure",
    description:
      "Explore the High Atlas Mountains, traditional Berber villages, scenic valleys and unforgettable mountain adventures.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1200",
  },
  {
    name: "Sahara Desert",
    slug: "sahara-desert",
    subtitle: "Desert Experiences",
    description:
      "Discover the magic of the Sahara, ride camels across golden dunes and enjoy unforgettable desert nights.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200",
  },
  {
    name: "Marrakech Day Trips",
    slug: "marrakech-day-trips",
    subtitle: "Explore Morocco",
    description:
      "Discover beautiful destinations including Ourika Valley, Essaouira, Ouzoud Waterfalls and more.",
    image:
      "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=1200",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-stone-800">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-2xl font-bold tracking-tight text-amber-800">
            Plan to Morocco
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <Link href="/" className="hover:text-amber-700">Home</Link>
            <Link href="/categories/atlas-mountains" className="hover:text-amber-700">Atlas Mountains</Link>
            <Link href="/categories/sahara-desert" className="hover:text-amber-700">Sahara Desert</Link>
            <Link href="/categories/marrakech-day-trips" className="hover:text-amber-700">Day Trips</Link>
            <Link href="#contact" className="hover:text-amber-700">Contact</Link>
          </nav>

          <Link
            href="#tours"
            className="rounded-full bg-amber-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-amber-800"
          >
            Explore Tours
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative flex min-h-[540px] items-center justify-center overflow-hidden bg-stone-900 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2000"
          alt="Morocco Atlas Mountains"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />

        <div className="absolute inset-0 bg-black/35" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24 text-white">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
            Discover the Beauty of Morocco
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Your Journey,
            <br />
            Your Morocco
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/90 md:text-lg">
            Experience unforgettable private tours, Atlas Mountain adventures,
            Sahara Desert journeys and authentic Moroccan culture.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="#tours"
              className="rounded-full bg-amber-600 px-8 py-4 font-semibold text-white transition hover:bg-amber-700"
            >
              Discover Our Tours
            </Link>

            <Link
              href="#contact"
              className="rounded-full border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-stone-900"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-700">
          Welcome to Plan to Morocco
        </p>

        <h2 className="text-3xl font-bold md:text-4xl">
          Discover Morocco Your Way
        </h2>

        <p className="mt-6 leading-8 text-stone-600">
          From the spectacular Atlas Mountains to the golden Sahara Desert,
          discover Morocco through carefully planned private journeys and
          authentic local experiences.
        </p>
      </section>

      {/* Categories */}
      <section id="tours" className="mx-auto max-w-7xl px-5 pb-24">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-amber-700">
            Explore Our Destinations
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Choose Your Adventure
          </h2>

          <p className="mt-4 text-stone-600">
            Find the perfect experience for your Moroccan journey.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.slug}
              className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-72 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                <span className="absolute bottom-5 left-5 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
                  {category.subtitle}
                </span>
              </div>

              <div className="p-7">
                <h3 className="text-2xl font-bold">
                  {category.name}
                </h3>

                <p className="mt-4 min-h-24 leading-7 text-stone-600">
                  {category.description}
                </p>

                <Link
                  href={`/categories/${category.slug}`}
                  className="mt-6 inline-flex items-center gap-2 font-bold text-amber-700 transition hover:gap-4 hover:text-amber-900"
                >
                  Discover More <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-stone-900 px-6 py-20 text-center text-white">
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-amber-400">
          Start Your Journey
        </p>

        <h2 className="text-3xl font-bold md:text-4xl">
          Ready to Discover Morocco?
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-8 text-stone-300">
          Let us help you plan an unforgettable Moroccan experience.
          Get in touch and start planning your next adventure.
        </p>

        <a
          href="https://wa.me/212673785934"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full bg-amber-600 px-9 py-4 font-bold text-white transition hover:bg-amber-700"
        >
          Contact Us on WhatsApp
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-black px-6 py-8 text-center text-sm text-stone-400">
        <p className="text-lg font-bold text-white">Plan to Morocco</p>
        <p className="mt-3">
          Private Tours · Atlas Mountains · Sahara Desert · Morocco
        </p>
        <p className="mt-5">
          © {new Date().getFullYear()} Plan to Morocco. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
