import Link from "next/link";

const tours = [
  {
    title: "2 Days Atlas Trek",
    duration: "2 Days / 1 Night",
    description:
      "Discover the beautiful High Atlas Mountains, walk through traditional Berber villages and enjoy spectacular mountain landscapes.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
    href: "/atlas-mountains/2-days-atlas-trek",
  },
  {
    title: "3 Days Atlas Mountains Trek",
    duration: "3 Days / 2 Nights",
    description:
      "Explore the Atlas Mountains over three days, discover mountain trails, local culture and authentic Berber hospitality.",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200",
    href: "/atlas-mountains/3-days-atlas-trek",
  },
  {
    title: "4 Days Atlas Trek",
    duration: "4 Days / 3 Nights",
    description:
      "Enjoy a longer mountain adventure through beautiful valleys, remote villages and amazing landscapes.",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200",
    href: "/atlas-mountains/4-days-atlas-trek",
  },
  {
    title: "Imlil & Berber Villages",
    duration: "Day Trip",
    description:
      "Discover Imlil village, meet local communities and experience the traditional lifestyle of the High Atlas.",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    href: "/atlas-mountains/imlil-berber-villages",
  },
  {
    title: "Azzaden Valley Trek",
    duration: "2 Days",
    description:
      "Explore the beautiful Azzaden Valley, traditional mountain villages and scenic trails surrounded by the High Atlas.",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    href: "/atlas-mountains/azzaden-valley-trek",
  },
  {
    title: "Talamrout Summit Hike",
    duration: "Day Trip",
    description:
      "Enjoy a rewarding hike to Talamrout Summit and discover panoramic views over the Atlas Mountains.",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200",
    href: "/atlas-mountains/talamrout-summit-hike",
  },
];

export default function AtlasMountainsPage() {
  return (
    <main style={{ background: "#f8f6ef", color: "#263b2b", minHeight: "100vh" }}>

      {/* HERO */}
      <section
        style={{
          minHeight: "430px",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1800')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: "white",
          padding: "60px 20px",
        }}
      >
        <div style={{ maxWidth: "800px" }}>
          <p style={{ letterSpacing: "4px", fontSize: "13px" }}>
            PLAN TO MOROCCO
          </p>
          <h1 style={{ fontSize: "clamp(38px, 7vw, 65px)", margin: "15px 0" }}>
            Atlas Mountains Morocco
          </h1>
          <p style={{ fontSize: "17px", lineHeight: 1.8 }}>
            Discover the beauty of the High Atlas Mountains, traditional
            Berber villages and unforgettable mountain adventures.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section
        style={{
          textAlign: "center",
          maxWidth: "850px",
          margin: "auto",
          padding: "65px 20px 35px",
        }}
      >
        <p style={{ color: "#b77b45", letterSpacing: "3px", fontSize: "13px" }}>
          EXPLORE THE HIGH ATLAS
        </p>
        <h2 style={{ fontSize: "clamp(27px, 4vw, 39px)", margin: "15px 0" }}>
          Our Atlas Mountains Tours
        </h2>
        <p style={{ color: "#666", lineHeight: 1.9 }}>
          Choose your adventure and explore mountain villages, beautiful
          valleys and spectacular landscapes with Plan to Morocco.
        </p>
      </section>

      {/* TOURS */}
      <section
        style={{
          maxWidth: "1200px",
          margin: "auto",
          padding: "30px 20px 85px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: "28px",
          }}
        >
          {tours.map((tour, index) => (
            <article
              key={tour.title}
              style={{
                background: "white",
                borderRadius: "8px",
                overflow: "hidden",
                boxShadow: "0 5px 22px rgba(0,0,0,.08)",
              }}
            >
              <div
                style={{
                  height: "230px",
                  backgroundImage: `url('${tour.image}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />

              <div style={{ padding: "24px" }}>
                <p
                  style={{
                    color: "#b77b45",
                    fontSize: "12px",
                    letterSpacing: "1px",
                  }}
                >
                  {tour.duration}
                </p>

                <h2 style={{ fontSize: "21px", margin: "10px 0" }}>
                  {tour.title}
                </h2>

                <p
                  style={{
                    color: "#707070",
                    lineHeight: 1.8,
                    fontSize: "14px",
                    minHeight: "100px",
                  }}
                >
                  {tour.description}
                </p>

                <Link
                  href={tour.href}
                  style={{
                    display: "inline-block",
                    marginTop: "15px",
                    padding: "13px 22px",
                    background: "#294b36",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: "4px",
                    fontSize: "13px",
                    fontWeight: "bold",
                  }}
                >
                  VIEW TOUR →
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
        <h2 style={{ fontSize: "32px" }}>
          Ready for Your Atlas Adventure?
        </h2>
        <p style={{ lineHeight: 1.8, margin: "15px auto 25px" }}>
          Contact us to plan your mountain experience.
        </p>
        <a
          href="https://wa.me/212673785934"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            background: "#b77b45",
            color: "white",
            padding: "15px 28px",
            textDecoration: "none",
            borderRadius: "4px",
            fontWeight: "bold",
          }}
        >
          BOOK ON WHATSAPP
        </a>
      </section>

      <footer
        style={{
          background: "#1d3024",
          color: "white",
          textAlign: "center",
          padding: "25px 15px",
          fontSize: "13px",
        }}
      >
        © {new Date().getFullYear()} Plan to Morocco. All Rights Reserved.
      </footer>
    </main>
  );
}
