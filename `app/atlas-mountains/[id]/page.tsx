import Link from "next/link";
import { notFound } from "next/navigation";
import { tours } from "../../../lib/tours";

export default async function TourDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tour = tours.find((item) => item.id === id);

  if (!tour) notFound();

  return (
    <main style={{ background: "#f8f6f0", color: "#26352a", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "auto", padding: "30px 20px" }}>
        <Link href="/atlas-mountains">← Back to Atlas Mountains</Link>

        <div style={{ marginTop: 25 }}>
          <img
            src={tour.image}
            alt={tour.title}
            style={{ width: "100%", height: 420, objectFit: "cover", borderRadius: 16 }}
          />
        </div>

        <h1 style={{ fontSize: 38, marginTop: 25 }}>{tour.title}</h1>
        <p>{tour.duration} · {tour.category}</p>
        <h2>About This Tour</h2>
        <p>{tour.description}</p>

        <h2>Itinerary</h2>
        {tour.itinerary.map((day) => (
          <section key={day.day} style={{ background: "white", padding: 20, borderRadius: 12, marginBottom: 12 }}>
            <h3>{day.day}: {day.title}</h3>
            <p>{day.description}</p>
          </section>
        ))}

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: 20, marginTop: 30 }}>
          <section>
            <h2>What's Included</h2>
            <ul>{tour.included.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section>
            <h2>What's Not Included</h2>
            <ul>{tour.excluded.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>

        <h2>Price: {tour.price}</h2>

        <a
          href={`https://wa.me/212673785934?text=${encodeURIComponent("Hello, I am interested in " + tour.title)}`}
          style={{ display: "inline-block", background: "#263f2e", color: "white", padding: "15px 28px", borderRadius: 8, textDecoration: "none", marginTop: 15 }}
        >
          Book This Tour on WhatsApp
        </a>
      </div>
    </main>
  );
}
