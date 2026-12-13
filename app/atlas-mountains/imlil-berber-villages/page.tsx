import Link from "next/link";

const whatsapp =
  "https://wa.me/212673785934?text=Hello%2C%20I%20am%20interested%20in%20the%20Imlil%20%26%20Berber%20Villages%20tour.";

export default function ImlilTourPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="relative flex min-h-[420px] items-end bg-gray-900">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800"
          alt="Atlas Mountains"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="relative z-10 w-full bg-gradient-to-t from-black/80 to-transparent px-6 py-16 text-white md:px-16">
          <Link href="/atlas-mountains" className="text-sm text-white/80">
            ← Back to Atlas Mountains
          </Link>
          <p className="mt-8 text-sm uppercase tracking-widest text-red-300">
            Atlas Mountains Morocco
          </p>
          <h1 className="mt-3 text-4xl font-bold md:text-6xl">
            Imlil & Berber Villages
          </h1>
          <p className="mt-4 text-lg">Full Day Experience · High Atlas Mountains</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-3">
        <div className="space-y-12 lg:col-span-2">
          <div>
            <h2 className="text-3xl font-bold">About This Experience</h2>
            <p className="mt-5 leading-8 text-gray-600">
              Discover Imlil, a beautiful mountain village in the heart of
              Morocco's High Atlas. Walk through traditional Amazigh villages,
              enjoy spectacular mountain scenery and experience the warm
              hospitality of local communities.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Tour Highlights</h2>
            <ul className="mt-5 space-y-3 text-gray-600">
              <li>✓ Discover the mountain village of Imlil.</li>
              <li>✓ Explore traditional Amazigh villages.</li>
              <li>✓ Enjoy panoramic views of the High Atlas.</li>
              <li>✓ Experience local culture and hospitality.</li>
              <li>✓ Enjoy a traditional Moroccan lunch.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold">Suggested Itinerary</h2>
            <div className="mt-6 space-y-7 border-l-2 border-red-700 pl-6">
              <div>
                <h3 className="font-bold">Departure from Marrakech</h3>
                <p className="mt-2 leading-7 text-gray-600">
                  Travel towards the High Atlas Mountains and enjoy the
                  beautiful scenery along the way.
                </p>
              </div>
              <div>
                <h3 className="font-bold">Arrival in Imlil</h3>
                <p className="mt-2 leading-7 text-gray-600">
                  Meet your local guide and begin exploring the mountain
                  surroundings.
                </p>
              </div>
              <div>
                <h3 className="font-bold">Berber Villages Walk</h3>
                <p className="mt-2 leading-7 text-gray-600">
                  Walk through traditional villages and discover local
                  architecture and everyday life.
                </p>
              </div>
              <div>
                <h3 className="font-bold">Traditional Lunch</h3>
                <p className="mt-2 leading-7 text-gray-600">
                  Enjoy a Moroccan meal and relax in the mountain atmosphere.
                </p>
              </div>
              <div>
                <h3 className="font-bold">Return to Marrakech</h3>
                <p className="mt-2 leading-7 text-gray-600">
                  End your experience and return to Marrakech.
                </p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold">What's Included</h2>
            <ul className="mt-5 space-y-3 text-gray-600">
              <li>✓ Private transport from Marrakech (if selected).</li>
              <li>✓ Local mountain guide.</li>
              <li>✓ Traditional lunch (if selected).</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold">What's Not Included</h2>
            <ul className="mt-5 space-y-3 text-gray-600">
              <li>× Personal expenses.</li>
              <li>× Drinks.</li>
              <li>× Tips.</li>
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-gray-200 p-7 shadow-lg">
          <p className="text-sm text-gray-500">Your Mountain Experience</p>
          <h3 className="mt-3 text-2xl font-bold">
            Imlil & Berber Villages
          </h3>
          <div className="mt-6 space-y-4 border-y py-5 text-gray-600">
            <p>Duration: Full Day</p>
            <p>Location: Imlil, High Atlas</p>
            <p>Experience: Village walk and local culture</p>
          </div>
          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 block rounded-full bg-red-700 px-6 py-4 text-center font-semibold text-white hover:bg-red-800"
          >
            Book This Experience
          </a>
        </aside>
      </section>
    </main>
  );
}
