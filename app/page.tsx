import Link from "next/link";

const categories = [
  {
    name: "Atlas Mountains",
    slug: "atlas-mountains",
    description:
      "Discover the High Atlas Mountains, traditional Berber villages, beautiful valleys and unforgettable hiking adventures.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1200",
  },
  {
    name: "Sahara Desert",
    slug: "sahara-desert",
    description:
      "Experience the magic of the Sahara with camel rides, golden dunes and unforgettable nights under the stars.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200",
  },
  {
    name: "Marrakech Day Trips",
    slug: "marrakech-day-trips",
    description:
      "Explore Essaouira, Ourika Valley, Ouzoud Waterfalls and the most beautiful destinations around Marrakech.",
    image:
      "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=1200",
  },
];

const faqs = [
  {
    q: "Are your tours private?",
    a: "Yes, we organize private tours and experiences for travelers who want to explore Morocco at their own pace.",
  },
  {
    q: "Where do the tours start?",
    a: "Most of our excursions start from Marrakech. Pickup details depend on your chosen experience.",
  },
  {
    q: "Can I customize my trip?",
    a: "Yes! Contact us to discuss your preferred destinations, travel dates and activities.",
  },
  {
    q: "How can I book?",
    a: "You can contact us directly through WhatsApp or email to arrange your booking.",
  },
  {
    q: "Do prices depend on the number of people?",
    a: "Yes. Prices may vary depending on the season and number of participants.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-stone-800">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold text-amber-800">
            Plan to Morocco
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <Link href="/" className="hover:text-amber-700">Home</Link>
            <Link href="#about" className="hover:text-amber-700">About</Link>
            <Link href="#destinations" className="hover:text-amber-700">Destinations</Link>
            <Link href="#reviews" className="hover:text-amber-700">Reviews</Link>
            <Link href="#faq" className="hover:text-amber-700">FAQ</Link>
            <Link href="#contact" className="hover:text-amber-700">Contact</Link>
          </nav>

          <a
            href="https://wa.me/212673785934"
            className="rounded-full bg-amber-700 px-5 py-3 text-sm font-semibold text-white hover:bg-amber-800"
          >
            Book Now
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative flex min-h-[540px] items-center justify-center overflow-hidden text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800"
          alt="Morocco mountain landscape"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 py-24">
          <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-amber-300">
            Welcome to Plan to Morocco
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Discover Morocco
            <br />
            Your Way
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/90">
            Explore the Atlas Mountains, experience the Sahara Desert
            and discover unforgettable destinations around Marrakech.
          </p>

          <Link
            href="#destinations"
            className="mt-9 inline-block rounded-full bg-amber-600 px-9 py-4 font-bold text-white transition hover:bg-amber-700"
          >
            Explore Our Tours
          </Link>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-20 text-center">
        <p className="font-bold uppercase tracking-widest text-amber-700">
          About Us
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Discover the Real Morocco
        </h2>

        <p className="mx-auto mt-6 max-w-3xl leading-8 text-stone-600">
          Plan to Morocco is dedicated to helping travelers discover
          Morocco through private journeys, authentic local experiences
          and carefully planned adventures. From mountain landscapes
          to the Sahara Desert, let us help you create unforgettable memories.
        </p>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-amber-700">
              Explore Morocco
            </p>

            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              Our Travel Categories
            </h2>

            <p className="mt-4 text-stone-600">
              Choose your next adventure.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {categories.map((category) => (
              <article
                key={category.slug}
                className="group overflow-hidden rounded-2xl bg-stone-50 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold">
                    {category.name}
                  </h3>

                  <p className="mt-3 leading-7 text-stone-600">
                    {category.description}
                  </p>

                  <Link
                    href={`/categories/${category.slug}`}
                    className="mt-5 inline-block rounded-full bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800"
                  >
                    Discover More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-amber-700">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Travel With Confidence
            </h2>
          </div>

          <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["✦", "Private Tours", "Enjoy experiences designed around your plans."],
              ["◆", "Local Experiences", "Discover authentic Moroccan culture."],
              ["♡", "Personal Service", "Friendly assistance throughout your journey."],
              ["✓", "Flexible Planning", "Travel arrangements adapted to your needs."],
            ].map(([icon, title, description]) => (
              <div key={title}>
                <div className="text-4xl text-amber-700">{icon}</div>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-bold uppercase tracking-widest text-amber-700">
            Guest Reviews
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            What Travelers Say About Us
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-stone-600">
            Read traveler feedback and discover more about our experiences.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Atlas+Mountains+Visit+Marrakech"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border p-8 transition hover:shadow-lg"
            >
              <div className="text-3xl">📍</div>
              <h3 className="mt-4 text-xl font-bold">Google Maps</h3>
              <p className="mt-3 text-stone-600">
                Find our business and explore traveler feedback.
              </p>
              <span className="mt-5 inline-block font-bold text-amber-700">
                View on Google →
              </span>
            </a>

            <a
              href="https://www.tripadvisor.com/Search?q=Atlas+Mountains+Visit"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border p-8 transition hover:shadow-lg"
            >
              <div className="text-3xl">🦉</div>
              <h3 className="mt-4 text-xl font-bold">Tripadvisor</h3>
              <p className="mt-3 text-stone-600">
                Explore our travel presence on Tripadvisor.
              </p>
              <span className="mt-5 inline-block font-bold text-amber-700">
                Find Us →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <p className="font-bold uppercase tracking-widest text-amber-700">
              FAQ
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border bg-white p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {faq.q}
                  <span className="text-xl text-amber-700">+</span>
                </summary>

                <p className="mt-4 leading-7 text-stone-600">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-stone-900 px-6 py-20 text-center text-white">
        <p className="font-bold uppercase tracking-widest text-amber-400">
          Contact Us
        </p>

        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          Let's Plan Your Next Adventure
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-stone-300">
          Contact us today and let us help you discover the beauty of Morocco.
        </p>

        <a
          href="https://wa.me/212673785934"
          className="mt-8 inline-block rounded-full bg-amber-600 px-9 py-4 font-bold hover:bg-amber-700"
        >
          Chat on WhatsApp
        </a>

        <p className="mt-5 text-stone-300">
          info@plantomorocco.com
        </p>
      </section>

      {/* FOOTER */}
      <footer className="bg-black px-6 py-12 text-center text-stone-400">
        <h2 className="text-2xl font-bold text-white">
          Plan to Morocco
        </h2>

        <p className="mt-3">
          Discover Morocco. Experience More.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="#about">About</Link>
          <Link href="#destinations">Destinations</Link>
          <Link href="#reviews">Reviews</Link>
          <Link href="#faq">FAQ</Link>
          <Link href="#contact">Contact</Link>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
          <a href="https://www.instagram.com/atlas_mountains_visit/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href="https://www.google.com/maps/search/?api=1&query=Atlas+Mountains+Visit+Marrakech" target="_blank" rel="noopener noreferrer">Google Maps</a>
          <a href="https://www.tripadvisor.com/Search?q=Atlas+Mountains+Visit" target="_blank" rel="noopener noreferrer">Tripadvisor</a>
        </div>

        <p className="mt-9 border-t border-stone-800 pt-6 text-xs">
          © {new Date().getFullYear()} Plan to Morocco. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
