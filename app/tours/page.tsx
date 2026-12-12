
import Link from "next/link";

const whatsapp = "https://wa.me/212673785934";

const categories = [
  {
    title: "Atlas Mountains Morocco",
    description:
      "Discover the beauty of the High Atlas Mountains, traditional Berber villages, scenic valleys and unforgettable mountain adventures.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
    href: "/atlas-mountains",
    number: "01",
  },
  {
    title: "Sahara Desert Morocco",
    description:
      "Experience the magic of the Moroccan Sahara, golden dunes, desert landscapes and unforgettable nights under the stars.",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1200",
    href: "/sahara-desert",
    number: "02",
  },
  {
    title: "Marrakech Day Trips",
    description:
      "Explore beautiful places around Marrakech, discover waterfalls, valleys, local culture and the landscapes of Morocco.",
    image:
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=1200",
    href: "/marrakech-day-trips",
    number: "03",
  },
  {
    title: "Trekking Mount Toubkal",
    description:
      "Challenge yourself with an unforgettable trekking adventure in the High Atlas and discover the magnificent Mount Toubkal.",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200",
    href: "/trekking-mount-toubkal",
    number: "04",
  },
];

export default function ToursPage() {
  return (
    <main style={{ background: "#f8f6ef", color: "#263b2b", minHeight: "100vh" }}>

      {/* HERO */}
      <section
        style={{
          minHeight: "480px",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.48),rgba(0,0,0,.48)),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "70px 20px",
          color: "white",
        }}
      >
        <div style={{ maxWidth: "850px" }}>
          <p style={{ letterSpacing: "4px", fontSize: "13px" }}>
            PLAN TO MOROCCO
          </p>
          <h1 style={{ fontSize: "clamp(38px, 7vw, 65px)", margin: "15px 0" }}>
            Discover Our Tours
          </h1>
          <p style={{ fontSize: "17px", lineHeight: 1.8 }}>
            Discover Morocco through unforgettable journeys, amazing
            landscapes and authentic local experiences.
          </p>
          <a
            href="#tour-categories"
            style={{
              display: "inline-block",
              marginTop: "25px",
              padding: "15px 30px",
              background: "#b77b45",
              color: "white",
              textDecoration: "none",
              borderRadius: "4px",
              fontWeight: "bold",
            }}
          >
            EXPLORE OUR TOURS
          </a>
        </div>
      </section>

      {/* INTRO */}
      <section
        style={{
          textAlign: "center",
          padding: "75px 20px 35px",
          maxWidth: "850px",
          margin: "auto",
        }}
      >
        <p style={{ color: "#b77b45", letterSpacing: "3px", fontSize: "13px" }}>
          YOUR MOROCCAN ADVENTURE STARTS HERE
        </p>
        <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", margin: "15px 0" }}>
          Explore Morocco Your Way
        </h2>
        <p style={{ color: "#666", lineHeight: 1.9, fontSize: "16px" }}>
          From the Atlas Mountains to the Sahara Desert, discover our
          destinations and choose the adventure that inspires you.
        </p>
      </section>

      {/* TOUR CATEGORIES */}
      <section
        id="tour-categories"
        style={{
          maxWidth: "1200px",
          margin: "auto",
          padding: "35px 20px 85px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "28px",
          }}
        >
          {categories.map((category) => (
            <article
              key={category.number}
              style={{
                background: "white",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 5px 22px rgba(0,0,0,.08)",
              }}
            >
              <div
                style={{
                  height: "250px",
                  backgroundImage: `url('${category.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    top: "15px",
                    left: "15px",
                    background: "#b77b45",
                    color: "white",
                    padding: "9px 13px",
                    borderRadius: "3px",
                    fontSize: "13px",
                  }}
                >
                  {category.number}
                </span>
              </div>

              <div style={{ padding: "25px" }}>
                <h3 style={{ fontSize: "22px", margin: "0 0 13px" }}>
                  {category.title}
                </h3>

                <p
                  style={{
                    color: "#707070",
                    lineHeight: 1.8,
                    fontSize: "14px",
                    minHeight: "100px",
                  }}
                >
                  {category.description}
                </p>

                <Link
                  href={category.href}
                  style={{
                    display: "inline-block",
                    marginTop: "12px",
                    padding: "13px 22px",
                    background: "#294b36",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "4px",
                    fontSize: "13px",
                    fontWeight: "bold",
                  }}
                >
                  EXPLORE TOURS →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        style={{
          background: "#294b36",
          color: "white",
          textAlign: "center",
          padding: "65px 20px",
        }}
      >
        <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)" }}>
          Plan Your Morocco Adventure
        </h2>
        <p style={{ lineHeight: 1.8, margin: "15px auto 25px", maxWidth: "600px" }}>
          Have a question or want to organize your trip? Contact us and
          let's start planning your Moroccan adventure.
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            background: "#b77b45",
            color: "white",
            padding: "15px 30px",
            borderRadius: "4px",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          CONTACT US ON WHATSAPP
        </a>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          background: "#1d3024",
          color: "white",
          textAlign: "center",
          padding: "25px 15px",
          fontSize: "13px",
        }}
      >
        <p>© {new Date().getFullYear()} Plan to Morocco. All Rights Reserved.</p>
        <p>Discover Morocco. Experience More.</p>
      </footer>
    </main>
  );
}
