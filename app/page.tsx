import Link from "next/link";

const categories = [
  {
    name: "Atlas Mountains",
    slug: "atlas-mountains",
    description:
      "Hiking, Berber villages, mountain valleys and unforgettable adventures in the High Atlas.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1200",
  },
  {
    name: "Sahara Desert",
    slug: "sahara-desert",
    description:
      "Explore golden dunes, camel rides, desert camps and magical nights under the stars.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200",
  },
  {
    name: "Marrakech Day Trips",
    slug: "marrakech-day-trips",
    description:
      "Discover Ourika Valley, Essaouira, Ouzoud Waterfalls and Morocco's beautiful landscapes.",
    image:
      "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=1200",
  },
];

const faqs = [
  {
    q: "Are your tours private?",
    a: "Yes. We organize private experiences. You can enjoy your journey with your own travel companions.",
  },
  {
    q: "Where do your tours start?",
    a: "Most of our excursions start from Marrakech. Pickup arrangements depend on your selected tour.",
  },
  {
    q: "Can I customize my trip?",
    a: "Yes. Contact us to discuss your preferred destinations, travel dates and activities.",
  },
  {
    q: "How can I book a tour?",
    a: "You can contact us directly through WhatsApp or email to check availability and arrange your booking.",
  },
  {
    q: "Are prices fixed?",
    a: "Prices depend on the tour, season and number of participants. Contact us for a personalized quotation.",
  },
  {
    q: "What happens if the weather changes?",
    a: "Mountain and outdoor itineraries may be adjusted depending on weather and safety conditions.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-800">

      {/* HEADER */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-2xl font-bold text-amber-800">
            Plan to Morocco
          </Link>

          <nav className="hidden gap-7 text-sm font-medium md:flex">
            <Link href="/">Home</Link>
            <Link href="#destinations">Destinations</Link>
            <Link href="#reviews">Reviews</Link>
            <Link href="#faq">FAQ</Link>
            <Link href="#contact">Contact</Link>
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
      <section className="relative flex min-h-[480px] items-center justify-center overflow-hidden text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800"
          alt="Mountain landscape"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-3xl px-6 py-24">
          <p className="mb-5 text-sm font-bold uppercase tracking-[4px] text-amber-300">
            Discover Morocco
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Explore Morocco Your Way
          </h1>

          <p className="mt-6 text-lg leading-8 text-white/90">
            Private tours, Atlas Mountain adventures and unforgettable
            Sahara Desert experiences.
          </p>

          <Link
            href="#destinations"
            className="mt-8 inline-block rounded-full bg-amber-600 px-8 py-4 font-bold hover:bg-amber-700"
          >
            Discover Our Tours
          </Link>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 text-center">
          <p className="font-semibold uppercase tracking-widest text-amber-700">
            Explore Morocco
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Our Destinations
          </h2>
          <p className="mt-4 text-stone-600">
            Choose your next Moroccan adventure.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {categories.map((c) => (
            <article
              key={c.slug}
              className="overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={c.image}
                alt={c.name}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-bold">{c.name}</h3>
                <p className="mt-3 leading-7 text-stone-600">
                  {c.description}
                </p>

                <Link
                  href={`/categories/${c.slug}`}
                  className="mt-5 inline-block rounded-full bg-amber-700 px-6 py-3 font-semibold text-white hover:bg-amber-800"
                >
                  Discover More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold">Why Choose Us?</h2>
            <p className="mt-3 text-stone-600">
              Discover Morocco with authentic local experiences.
            </p>
          </div>

          <div className="grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["✦", "Private Experiences", "Journeys designed around your plans."],
              ["◆", "Local Knowledge", "Discover Morocco with local insight."],
              ["♡", "Personal Service", "Friendly support before and during your trip."],
              ["✓", "Flexible Itineraries", "Travel plans adapted to your preferences."],
            ].map(([icon, title, desc]) => (
              <div key={title}>
                <div className="text-4xl text-amber-700">{icon}</div>
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-stone-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="font-semibold uppercase tracking-widest text-amber-700">
            Guest Feedback
          </p>
          <h2 className="mt-3 text-3xl font-bold">
            What Our Travelers Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-stone-600">
            Your feedback helps us improve our experiences and welcome
            more travelers to discover Morocco.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Plan+to+Morocco+Marrakech"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border bg-white p-8 transition hover:shadow-lg"
            >
              <div className="text-3xl">📍</div>
              <h3 className="mt-4 text-xl font-bold">Google Reviews</h3>
              <p className="mt-3 text-stone-600">
                Find us on Google Maps and read traveler feedback.
              </p>
              <span className="mt-5 inline-block font-bold text-amber-700">
                View Google Maps →
              </span>
            </a>

            <a
              href="https://www.tripadvisor.com/Search?q=Plan%20to%20Morocco"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border bg-white p-8 transition hover:shadow-lg"
            >
              <div className="text-3xl">🦉</div>
              <h3 className="mt-4 text-xl font-bold">Tripadvisor</h3>
              <p className="mt-3 text-stone-600">
                Discover our travel experiences on Tripadvisor.
              </p>
              <span className="mt-5 inline-block font-bold text-amber-700">
                Find Us →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <p className="font-semibold uppercase tracking-widest text-amber-700">
              Need Help?
            </p>
            <h2 className="mt-3 text-3xl font-bold">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-xl border border-stone-200 bg-stone-50 p-5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {faq.q}
                  <span className="text-xl text-amber-700 group-open:rotate-45">
                    +
                  </span>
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
        <h2 className="text-3xl font-bold md:text-4xl">
          Let's Plan Your Morocco Adventure
        </h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-stone-300">
          Have questions or want a personalized tour?
          Contact us and let's make your journey unforgettable.
        </p>

        <a
          href="https://wa.me/212673785934"
          className="mt-8 inline-block rounded-full bg-amber-600 px-9 py-4 font-bold hover:bg-amber-700"
        >
          WhatsApp Us
        </a>

        <p className="mt-5 text-stone-300">
          Email: info@plantomorocco.com
        </p>
      </section>

      {/* FOOTER */}
      <footer className="bg-black px-6 py-12 text-center text-stone-400">
        <h2 className="text-2xl font-bold text-white">
          Plan to Morocco
        </h2>

        <p className="mt-3">
          Private Tours · Atlas Mountains · Sahara Desert
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-6 text-sm">
          <Link href="/">Home</Link>
          <Link href="#destinations">Destinations</Link>
          <Link href="#reviews">Reviews</Link>
          <Link href="#faq">FAQ</Link>
          <Link href="#contact">Contact</Link>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-5">
          <a
            href="https://www.instagram.com/atlas_mountains_visit/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            Facebook
          </a>
          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            TikTok
          </a>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Plan+to+Morocco+Marrakech"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            Google Maps
          </a>
          <a
            href="https://www.tripadvisor.com/Search?q=Plan%20to%20Morocco"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            Tripadvisor
          </a>
        </div>

        <p className="mt-9 border-t border-stone-800 pt-6 text-xs">
          © {new Date().getFullYear()} Plan to Morocco. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
