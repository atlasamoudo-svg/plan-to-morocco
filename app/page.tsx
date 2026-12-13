"use client";

import { useState } from "react";

const WHATSAPP = "https://wa.me/212673785934";
const TIKTOK_VIDEO = "https://www.tiktok.com/embed/v2/7590000000000000000";

const photos = [
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
  "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200",
  "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
];

const tours = [
  {
    title: "Atlas Mountains Morocco",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000",
    description: "Discover the beautiful Atlas Mountains and traditional Berber villages.",
  },
  {
    title: "Sahara Desert Morocco",
    image: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1000",
    description: "Experience the magic of the Moroccan Sahara.",
  },
  {
    title: "Marrakech Day Trips",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1000",
    description: "Explore beautiful destinations around Marrakech.",
  },
  {
    title: "Trekking Mount Toubkal",
    image: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1000",
    description: "Discover the High Atlas and climb Mount Toubkal.",
  },
];

export default function Home() {
  const [showPhotos, setShowPhotos] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="absolute top-0 left-0 z-20 w-full flex justify-between items-center px-5 py-5 text-white">
        <a href="/" className="text-xl font-bold tracking-wide">
          PLAN TO MOROCCO
        </a>
        <a
          href={WHATSAPP}
          className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold"
        >
          WhatsApp
        </a>
      </header>

      <section className="relative h-[85vh] min-h-[500px] w-full overflow-hidden bg-black">
        <iframe
          src="https://www.tiktok.com/embed/v2/7590000000000000000"
          className="absolute inset-0 h-full w-full border-0"
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
          title="Plan to Morocco video"
        />

        <div className="absolute bottom-8 left-0 z-10 w-full px-5 text-center text-white pointer-events-none">
          <h1 className="text-3xl md:text-5xl font-bold">
            Discover Morocco
          </h1>
          <p className="mt-3 text-sm md:text-lg">
            Explore the Atlas Mountains, Sahara Desert and Marrakech.
          </p>
        </div>

        <button
          onClick={() => setShowPhotos(!showPhotos)}
          className="absolute bottom-5 right-5 z-30 flex h-12 w-12 items-center justify-center rounded-xl bg-white/90 text-2xl shadow-lg"
          aria-label="Show photos"
        >
          📸
        </button>

        {showPhotos && (
          <div className="absolute bottom-20 right-5 z-30 flex gap-2 rounded-xl bg-black/70 p-2">
            {photos.map((photo, index) => (
              <button
                key={photo}
                onClick={() => setActivePhoto(index)}
                className="h-12 w-12 overflow-hidden rounded-lg border-2 border-white"
              >
                <img
                  src={photo}
                  alt="Morocco landscape"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {showPhotos && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/90 p-5">
            <button
              onClick={() => setShowPhotos(false)}
              className="absolute right-5 top-5 text-3xl text-white"
              aria-label="Close photos"
            >
              ✕
            </button>
            <button
              onClick={() =>
                setActivePhoto((activePhoto + photos.length - 1) % photos.length)
              }
              className="mr-3 text-3xl text-white"
            >
              ‹
            </button>
            <img
              src={photos[activePhoto]}
              alt="Morocco"
              className="max-h-[70vh] max-w-[75%] rounded-xl object-contain"
            />
            <button
              onClick={() =>
                setActivePhoto((activePhoto + 1) % photos.length)
              }
              className="ml-3 text-3xl text-white"
            >
              ›
            </button>
          </div>
        )}
      </section>

      <section className="px-5 py-14 text-center">
        <h2 className="text-3xl font-bold">Explore Morocco</h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Discover unforgettable experiences with Plan to Morocco.
        </p>

        <div className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tours.map((tour) => (
            <article
              key={tour.title}
              className="overflow-hidden rounded-2xl bg-white shadow-md"
            >
              <img
                src={tour.image}
                alt={tour.title}
                className="h-52 w-full object-cover"
                loading="lazy"
              />
              <div className="p-5 text-left">
                <h3 className="text-lg font-bold">{tour.title}</h3>
                <p className="mt-2 text-sm text-gray-600">
                  {tour.description}
                </p>
                <a
                  href={WHATSAPP}
                  className="mt-5 inline-block rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white"
                >
                  Discover More
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="bg-gray-950 px-5 py-10 text-center text-white">
        <h2 className="text-2xl font-bold">Plan to Morocco</h2>
        <p className="mt-3 text-sm text-gray-400">
          Your journey, our passion.
        </p>
        <a
          href={WHATSAPP}
          className="mt-5 inline-block rounded-full bg-green-600 px-6 py-3 font-semibold"
        >
          Contact us on WhatsApp
        </a>
        <p className="mt-8 text-xs text-gray-500">
          © 2026 Plan to Morocco. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
