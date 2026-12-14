import Link from "next/link";
import { notFound } from "next/navigation";
import { getAtlasTour } from "../../atlas-tours";

export default async function AtlasTourDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tour = getAtlasTour(slug);

  if (!tour) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(
    `Hello, I would like to book or get more information about ${tour.title}.`
  );

  return (
    <main style={{ background: "#f8f7f2", color: "#263b30", minHeight: "100vh", fontFamily: "Arial, sans-serif" }}>
      <div style={{ maxWidth: "1100px", margin: "auto", padding: "30px 20px" }}>
        <Link href="/atlas-mountains" style={{ color: "#263b30", textDecoration: "none" }}>
          ← Back to Atlas Mountains
        </Link>

        <div style={{ marginTop: "25px" }}>
          <img
            src={tour.image}
            alt={tour.title}
            style={{ width: "100%", height: "420px", objectFit: "cover", borderRadius: "12px" }}
          />
        </div>

        <p style={{ color: "#b9955b", fontWeight: "bold", marginTop: "30px" }}>
          {tour.duration} · {tour.location}
        </p>

        <h1 style={{ fontFamily: "Georgia, serif", fontSize: "42px" }}>
          {tour.title}
        </h1>

        <h3>{tour.subtitle}</h3>

        <p style={{ lineHeight: 1.9, color: "#666" }}>
          {tour.description}
        </p>

        {tour.gallery.length > 0 && (
          <section style={{ marginTop: "35px" }}>
            <h2>Photo Gallery</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "15px" }}>
              {tour.gallery.map((photo, index) => (
                <img
                  key={index}
                  src={photo}
                  alt={`${tour.title} ${index + 1}`}
                  style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "10px" }}
                />
              ))}
            </div>
          </section>
        )}

        <section style={{ marginTop: "40px" }}>
          <h2>Tour Itinerary</h2>
          {tour.itinerary.map((item, index) => (
            <div key={index} style={{ background: "white", padding: "20px", marginBottom: "12px", borderRadius: "10px" }}>
              <strong style={{ color: "#b9955b" }}>{item.time}</strong>
              <h3>{item.title}</h3>
              <p style={{ color: "#666", lineHeight: 1.7 }}>{item.description}</p>
            </div>
          ))}
        </section>

        <section style={{ marginTop: "40px" }}>
          <h2>Tour Highlights</h2>
          <ul>
            {tour.highlights.map((item, index) => (
              <li key={index} style={{ padding: "8px 0" }}>{item}</li>
            ))}
          </ul>
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px", marginTop: "35px" }}>
          <section style={{ background: "white", padding: "22px", borderRadius: "10px" }}>
            <h2>What's Included</h2>
            <ul>
              {tour.included.map((item, index) => (
                <li key={index} style={{ padding: "7px 0" }}>{item}</li>
              ))}
            </ul>
          </section>

          <section style={{ background: "white", padding: "22px", borderRadius: "10px" }}>
            <h2>What's Not Included</h2>
            <ul>
              {tour.excluded.map((item, index) => (
                <li key={index} style={{ padding: "7px 0" }}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section style={{ background: "white", padding: "25px", borderRadius: "10px", marginTop: "35px", textAlign: "center" }}>
          <h2>Price</h2>
          <h3 style={{ color: "#b9955b" }}>{tour.price}</h3>
          <a
            href={`https://wa.me/212673785934?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", background: "#20a65a", color: "white", padding: "15px 25px", borderRadius: "6px", textDecoration: "none", marginTop: "15px", fontWeight: "bold" }}
          >
            Book This Tour on WhatsApp
          </a>
        </section>
      </div>
    </main>
  );
}
