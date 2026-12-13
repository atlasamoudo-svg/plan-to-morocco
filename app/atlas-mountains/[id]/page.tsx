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

  if (!tour) {
    notFound();
  }

  const whatsapp = `https://wa.me/212673785934?text=${encodeURIComponent(
    `Hello, I am interested in ${tour.title}. Please send me more information.`
  )}`;

  return (
    <main style={{
      background: "#f8f7f2",
      color: "#263b2d",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        position: "relative",
        height: "450px",
        overflow: "hidden"
      }}>
        <img
          src={tour.image}
          alt={tour.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover"
          }}
        />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(transparent, rgba(0,0,0,0.8))",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "35px 7%",
          color: "white"
        }}>
          <p>{tour.category}</p>
          <h1 style={{
            fontSize: "clamp(32px, 5vw, 55px)",
            margin: "10px 0"
          }}>
            {tour.title}
          </h1>
          <p>{tour.duration} · Private Experience</p>
        </div>
      </div>

      <div style={{
        maxWidth: "1150px",
        margin: "auto",
        padding: "40px 20px"
      }}>
        <Link href="/atlas-mountains" style={{
          color: "#426447",
          textDecoration: "none",
          fontWeight: "bold"
        }}>
          ← Back to Atlas Mountains
        </Link>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "40px",
          marginTop: "35px"
        }}>
          <section>
            <h2>About This Tour</h2>
            <p style={{ lineHeight: 1.9, color: "#626b62" }}>
              {tour.description}
            </p>

            <h2 style={{ marginTop: "35px" }}>
              Tour Itinerary
            </h2>

            {tour.itinerary.map((day) => (
              <div key={day.day} style={{
                background: "white",
                padding: "22px",
                borderRadius: "12px",
                marginBottom: "15px",
                borderLeft: "4px solid #587a56"
              }}>
                <strong>{day.day}</strong>
                <h3>{day.title}</h3>
                <p style={{ lineHeight: 1.7 }}>
                  {day.description}
                </p>
              </div>
            ))}

            {tour.gallery?.length > 0 && (
              <>
                <h2 style={{ marginTop: "35px" }}>Photo Gallery</h2>
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "12px"
                }}>
                  {tour.gallery.map((photo, index) => (
                    <img
                      key={index}
                      src={photo}
                      alt={`${tour.title} ${index + 1}`}
                      style={{
                        width: "100%",
                        height: "160px",
                        objectFit: "cover",
                        borderRadius: "10px"
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </section>

          <aside>
            <div style={{
              background: "white",
              padding: "28px",
              borderRadius: "15px",
              boxShadow: "0 5px 25px rgba(0,0,0,0.06)"
            }}>
              <h2>Tour Information</h2>
              <p><strong>Duration:</strong> {tour.duration}</p>
              <p><strong>Category:</strong> {tour.category}</p>

              <hr style={{ margin: "25px 0" }} />

              <h2>What's Included</h2>
              <ul style={{ lineHeight: 2 }}>
                {tour.included.map((item) => (
                  <li key={item}>✓ {item}</li>
                ))}
              </ul>

              <hr style={{ margin: "25px 0" }} />

              <h2>What's Not Included</h2>
              <ul style={{ lineHeight: 2 }}>
                {tour.excluded.map((item) => (
                  <li key={item}>✕ {item}</li>
                ))}
              </ul>

              <hr style={{ margin: "25px 0" }} />

              <h2>Price</h2>
              <p style={{
                fontSize: "25px",
                fontWeight: "bold",
                color: "#55764f"
              }}>
                {tour.price}
              </p>

              <a href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  background: "#263f2e",
                  color: "white",
                  textAlign: "center",
                  padding: "16px",
                  borderRadius: "8px",
                  textDecoration: "none",
                  fontWeight: "bold",
                  marginTop: "20px"
                }}>
                Book This Tour on WhatsApp
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
