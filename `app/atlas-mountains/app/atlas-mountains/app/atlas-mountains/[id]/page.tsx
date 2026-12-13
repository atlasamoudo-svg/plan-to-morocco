import Link from "next/link";
import { notFound } from "next/navigation";
import { tours } from "../../../../../../lib/tours";

export default async function TourDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tour = tours.find((item) => item.id === id);

  if (!tour) {
    notFound();
  }

  const whatsapp = `https://wa.me/212673785934?text=${encodeURIComponent(
    `Hello, I am interested in ${tour.title}. Please send me more information.`
  )}`;

  return (
    <main style={{
      background: "#f8f6f0",
      color: "#26352a",
      minHeight: "100vh",
      padding: "40px 20px"
    }}>
      <div style={{ maxWidth: "1100px", margin: "auto" }}>

        <Link href="/atlas-mountains">
          ← Back to Atlas Mountains
        </Link>

        <img
          src={tour.image}
          alt={tour.title}
          style={{
            width: "100%",
            height: "450px",
            objectFit: "cover",
            borderRadius: "16px",
            marginTop: "25px"
          }}
        />

        <h1 style={{ fontSize: "40px", marginTop: "25px" }}>
          {tour.title}
        </h1>

        <p>{tour.duration} | {tour.category}</p>

        <h2>About This Tour</h2>
        <p style={{ lineHeight: 1.8 }}>{tour.description}</p>

        <h2>Photo Gallery</h2>
        {tour.gallery?.length > 0 && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "15px"
          }}>
            {tour.gallery.map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={`${tour.title} photo ${index + 1}`}
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "12px"
                }}
              />
            ))}
          </div>
        )}

        <h2 style={{ marginTop: "35px" }}>Tour Itinerary</h2>

        {tour.itinerary.map((day) => (
          <section key={day.day} style={{
            background: "white",
            padding: "22px",
            borderRadius: "12px",
            marginBottom: "15px"
          }}>
            <h3>{day.day}: {day.title}</h3>
            <p>{day.description}</p>
          </section>
        ))}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
          marginTop: "35px"
        }}>
          <section>
            <h2>What's Included</h2>
            <ul>
              {tour.included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>What's Not Included</h2>
            <ul>
              {tour.excluded.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <h2>Price: {tour.price}</h2>

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            background: "#263f2e",
            color: "white",
            padding: "16px 30px",
            borderRadius: "8px",
            textDecoration: "none",
            marginTop: "15px"
          }}
        >
          Book This Tour on WhatsApp
        </a>

      </div>
    </main>
  );
}
