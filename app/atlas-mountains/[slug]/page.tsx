"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams, notFound } from "next/navigation";
import { getAtlasTour } from "../../atlas-tours";

export default function AtlasTourDetails() {
  const { slug } = useParams<{ slug: string }>();
  const tour = getAtlasTour(slug);

  const [activeTab, setActiveTab] = useState<"included" | "excluded">("included");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!tour) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(
    `Hello, I would like to book or get more information about ${tour.title}. Please confirm availability, price and details for my group.`
  );

  const photos = [tour.image, ...tour.gallery].filter(Boolean);

  const hasPrice =
    tour.price &&
    tour.price.toLowerCase() !== "on request";

  return (
    <main style={styles.main}>
      <div style={styles.container}>

        <Link href="/atlas-mountains" style={styles.back}>
          ← Back to Atlas Mountains
        </Link>

        {/* PHOTO GALLERY */}
        <section style={styles.gallery}>
          <div style={styles.mainPhoto}>
            <img
              src={photos[0]}
              alt={tour.title}
              style={styles.mainImage}
              onClick={() => setSelectedImage(photos[0])}
            />

            <button
              style={styles.viewPhotos}
              onClick={() => setSelectedImage(photos[0])}
            >
              ▦ View photos
            </button>
          </div>

          <div style={styles.sidePhotos}>
            {photos.slice(1, 5).map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={`${tour.title} ${index + 1}`}
                style={styles.smallImage}
                onClick={() => setSelectedImage(photo)}
              />
            ))}

            {photos.length < 2 && (
              <div style={styles.photoPlaceholder}>
                More photos coming soon
              </div>
            )}
          </div>
        </section>

        {/* IMAGE LIGHTBOX */}
        {selectedImage && (
          <div
            style={styles.lightbox}
            onClick={() => setSelectedImage(null)}
          >
            <button
              style={styles.closeButton}
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>

            <img
              src={selectedImage}
              alt={tour.title}
              style={styles.lightboxImage}
              onClick={(event) => event.stopPropagation()}
            />
          </div>
        )}

        {/* TOUR INTRODUCTION */}
        <section style={styles.intro}>
          <p style={styles.meta}>
            {tour.duration} · {tour.location}
          </p>

          <h1 style={styles.title}>{tour.title}</h1>

          <h3 style={styles.subtitle}>{tour.subtitle}</h3>

          <p style={styles.description}>{tour.description}</p>
        </section>

        {/* BOOKING CARD */}
        <section style={styles.bookingCard}>
          <div>
            <span style={styles.priceLabel}>Tour Price</span>

            {hasPrice ? (
              <h2 style={styles.bookingPrice}>
                {tour.price}
                <span style={styles.bookingPerPerson}>
                  {" "}per person
                </span>
              </h2>
            ) : (
              <h2 style={styles.requestPrice}>
                Price on Request
              </h2>
            )}

            <p style={styles.priceNote}>
              Book Now / Pay Later
            </p>

            <p style={styles.bookingDescription}>
              Contact us to check availability and confirm your booking.
            </p>
          </div>

          <a
            href={`https://wa.me/212673785934?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.bookButton}
          >
            Book Now / Pay Later →
          </a>
        </section>

        {/* GROUP PRICING */}
        {tour.groupPricing && tour.groupPricing.length > 0 && (
          <section style={styles.bookingSection}>
            <h2 style={styles.sectionTitle}>Group Pricing</h2>

            <p style={styles.priceLabel}>Price per person</p>

            <div style={styles.pricingGrid}>
              {tour.groupPricing.map((item) => (
                <div key={item.people} style={styles.priceCard}>
                  <strong>{item.people}</strong>

                  <h3 style={styles.price}>
                    {item.price}
                  </h3>

                  <span style={styles.perPerson}>
                    per person
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ITINERARY */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Tour Itinerary</h2>

          <div style={styles.timeline}>
            {tour.itinerary.map((item, index) => (
              <div key={index} style={styles.day}>
                <div style={styles.dayNumber}>
                  {index + 1}
                </div>

                <div style={styles.dayContent}>
                  <span style={styles.dayTime}>
                    {item.time}
                  </span>

                  <h3 style={styles.dayTitle}>
                    {item.title}
                  </h3>

                  <p style={styles.dayDescription}>
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Tour Highlights</h2>

          <div style={styles.highlights}>
            {tour.highlights.map((item, index) => (
              <div key={index} style={styles.highlight}>
                <span style={styles.check}>✓</span>
                {item}
              </div>
            ))}
          </div>
        </section>

        {/* INCLUDED / NOT INCLUDED */}
        <section style={styles.includedSection}>
          <h2 style={styles.sectionTitle}>
            What is and isn't Included?
          </h2>

          <div style={styles.tabs}>
            <button
              onClick={() => setActiveTab("included")}
              style={{
                ...styles.tab,
                ...(activeTab === "included"
                  ? styles.activeTab
                  : {}),
              }}
            >
              ✓ Included
            </button>

            <button
              onClick={() => setActiveTab("excluded")}
              style={{
                ...styles.tab,
                ...(activeTab === "excluded"
                  ? styles.activeTab
                  : {}),
              }}
            >
              ✕ Not included
            </button>
          </div>

          <div style={styles.tabContent}>
            {activeTab === "included"
              ? tour.included.map((item, index) => (
                  <div key={index} style={styles.listItem}>
                    <span style={styles.greenIcon}>✓</span>
                    {item}
                  </div>
                ))
              : tour.excluded.map((item, index) => (
                  <div key={index} style={styles.listItem}>
                    <span style={styles.redIcon}>×</span>
                    {item}
                  </div>
                ))}
          </div>
        </section>

      </div>
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    background: "#ffffff",
    color: "#263b30",
    minHeight: "100vh",
    fontFamily: "Arial, sans-serif",
  },

  container: {
    maxWidth: "1180px",
    margin: "auto",
    padding: "30px 20px 70px",
  },

  back: {
    color: "#526b5b",
    textDecoration: "none",
    fontSize: "14px",
    display: "inline-block",
    marginBottom: "25px",
  },

  gallery: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "10px",
    height: "430px",
    overflow: "hidden",
    borderRadius: "14px",
  },

  mainPhoto: {
    position: "relative",
    minWidth: 0,
    height: "100%",
  },

  mainImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    cursor: "pointer",
  },

  sidePhotos: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gridTemplateRows: "1fr 1fr",
    gap: "10px",
    minWidth: 0,
  },

  smallImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    cursor: "pointer",
    minHeight: 0,
  },

  photoPlaceholder: {
    gridColumn: "1 / 3",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f1f3ef",
    color: "#66766a",
    fontSize: "14px",
  },

  viewPhotos: {
    position: "absolute",
    bottom: "18px",
    right: "18px",
    padding: "11px 17px",
    background: "white",
    color: "#263b30",
    border: "none",
    borderRadius: "7px",
    cursor: "pointer",
    fontWeight: "bold",
  },

  lightbox: {
    position: "fixed",
    inset: 0,
    zIndex: 1000,
    background: "rgba(0,0,0,0.94)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "25px",
  },

  lightboxImage: {
    maxWidth: "95%",
    maxHeight: "85vh",
    objectFit: "contain",
  },

  closeButton: {
    position: "absolute",
    top: "20px",
    right: "25px",
    background: "transparent",
    color: "white",
    border: "none",
    fontSize: "42px",
    cursor: "pointer",
  },

  intro: {
    maxWidth: "850px",
    marginTop: "35px",
  },

  meta: {
    color: "#ad8951",
    fontWeight: "bold",
    fontSize: "14px",
  },

  title: {
    fontFamily: "Georgia, serif",
    fontSize: "clamp(30px, 5vw, 46px)",
    lineHeight: 1.2,
    margin: "12px 0",
  },

  subtitle: {
    fontWeight: 400,
    color: "#718174",
    fontSize: "19px",
  },

  description: {
    color: "#666f68",
    lineHeight: 1.9,
    fontSize: "16px",
    marginTop: "20px",
  },

  bookingCard: {
    marginTop: "30px",
    padding: "28px",
    background: "#f8f9f6",
    border: "1px solid #e5e9e3",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "20px",
    flexWrap: "wrap",
  },

  priceLabel: {
    color: "#718174",
    fontSize: "14px",
  },

  bookingPrice: {
    color: "#263b30",
    fontSize: "32px",
    margin: "10px 0",
  },

  bookingPerPerson: {
    fontSize: "15px",
    fontWeight: 400,
    color: "#718174",
  },

  requestPrice: {
    color: "#ad8951",
    fontSize: "26px",
    margin: "10px 0",
  },

  priceNote: {
    color: "#29934b",
    fontWeight: "bold",
    fontSize: "14px",
    margin: "8px 0",
  },

  bookingDescription: {
    color: "#718174",
    fontSize: "13px",
    lineHeight: 1.6,
    marginBottom: 0,
  },

  bookButton: {
    background: "#21864b",
    color: "white",
    padding: "16px 24px",
    borderRadius: "7px",
    textDecoration: "none",
    fontWeight: "bold",
    textAlign: "center",
  },

  bookingSection: {
    marginTop: "35px",
    padding: "30px",
    background: "#f8f9f6",
    borderRadius: "12px",
  },

  pricingGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "15px",
  },

  priceCard: {
    background: "white",
    padding: "22px 15px",
    borderRadius: "10px",
    textAlign: "center",
    border: "1px solid #e5e9e3",
  },

  price: {
    color: "#ad8951",
    fontSize: "28px",
    margin: "10px 0",
  },

  perPerson: {
    color: "#718174",
    fontSize: "13px",
  },

  section: {
    marginTop: "55px",
  },

  sectionTitle: {
    fontFamily: "Georgia, serif",
    fontSize: "29px",
    marginBottom: "25px",
    color: "#263b30",
  },

  timeline: {
    display: "grid",
    gap: "15px",
  },

  day: {
    display: "flex",
    gap: "18px",
    background: "#f8f9f6",
    padding: "22px",
    borderRadius: "10px",
  },

  dayNumber: {
    minWidth: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "#e8eee7",
    color: "#45634d",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },

  dayContent: {
    flex: 1,
  },

  dayTime: {
    color: "#b18b4e",
    fontSize: "13px",
    fontWeight: "bold",
  },

  dayTitle: {
    fontSize: "19px",
    margin: "8px 0",
  },

  dayDescription: {
    color: "#68736b",
    lineHeight: 1.7,
    margin: 0,
  },

  highlights: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "14px",
  },

  highlight: {
    padding: "17px",
    background: "#f8f9f6",
    borderRadius: "9px",
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },

  check: {
    color: "#38834e",
    fontWeight: "bold",
  },

  includedSection: {
    marginTop: "55px",
    background: "#f8f9f6",
    padding: "30px",
    borderRadius: "12px",
  },

  tabs: {
    display: "flex",
    gap: "12px",
    borderBottom: "1px solid #dce2dc",
  },

  tab: {
    padding: "14px 22px",
    background: "transparent",
    border: "none",
    borderBottom: "3px solid transparent",
    color: "#66736a",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  activeTab: {
    color: "#2e7042",
    borderBottom: "3px solid #2e7042",
  },

  tabContent: {
    padding: "24px 5px 5px",
    display: "grid",
    gap: "17px",
  },

  listItem: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    fontSize: "15px",
    color: "#4f5e53",
  },

  greenIcon: {
    color: "#29934b",
    fontWeight: "bold",
    fontSize: "19px",
  },

  redIcon: {
    color: "#c35b51",
    fontWeight: "bold",
    fontSize: "22px",
  },
};
