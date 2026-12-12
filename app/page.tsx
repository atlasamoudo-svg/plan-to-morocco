import Link from "next/link";

const categories = [
  {
    name: "Atlas Mountains",
    slug: "atlas-mountains",
    description: "Hiking, Berber villages and mountain valleys just a short drive from Marrakech.",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1200",
  },
  {
    name: "Sahara Desert",
    slug: "sahara-desert",
    description: "Camel treks, dunes of Merzouga and starry nights in the Sahara.",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200",
  },
  {
    name: "Marrakech Day Trips",
    slug: "marrakech-day-trips",
    description: "Discover Essaouira, Ourika Valley and Ouzoud Falls in one day.",
    image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?w=1200",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50">
      <header className="px-6 py-6 text-center">
        <h1 className="text-3xl font-bold text-stone-800">Plan to Morocco</h1>
        <p className="mt-2 text-stone-600">Private tours, desert trips and Atlas Mountains experiences</p>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 md:grid-cols-3">
        {categories.map((c) => (
          <article key={c.slug} className="overflow-hidden rounded-2xl bg-white shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.image} alt={c.name} className="h-64 w-full object-cover" />
            <div className="p-6">
              <h2 className="text-xl font-semibold text-stone-800">{c.name}</h2>
              <p className="mt-2 text-stone-600">{c.description}</p>
              <Link
                href={`/categories/${c.slug}`}
                className="mt-4 inline-block rounded-full bg-amber-600 px-5 py-2 text-white hover:bg-amber-700"
              >
                Discover More
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
