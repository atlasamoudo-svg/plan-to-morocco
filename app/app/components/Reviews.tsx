const reviews = [
  "Wonderful experience exploring Morocco!",
  "Beautiful landscapes and great hospitality.",
  "An unforgettable Atlas Mountains trip.",
  "Amazing organization and friendly service.",
  "A fantastic experience in Marrakech.",
  "We loved discovering Morocco with the team.",
];

export default function Reviews() {
  return (
    <div className="guest-reviews-strip">
      <div className="guest-reviews-track">
        {[0, 1].map((group) => (
          <div className="guest-reviews-group" key={group}>
            {reviews.map((review, index) => (
              <span className="guest-review" key={index}>
                <span className="guest-stars">★★★★★</span>
                <span>{review}</span>
                <span className="guest-dot">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>

      <style jsx global>{`
        .guest-reviews-strip {
          width: 100%;
          overflow: hidden;
          padding: 19px 0;
          background: #f7f2eb;
          border-top: 1px solid #eee5d9;
          border-bottom: 1px solid #eee5d9;
        }

        .guest-reviews-track {
          display: flex;
          width: max-content;
          animation: guest-reviews-move 45s linear infinite;
        }

        .guest-reviews-strip:hover .guest-reviews-track {
          animation-play-state: paused;
        }

        .guest-reviews-group {
          display: flex;
          align-items: center;
          flex-shrink: 0;
        }

        .guest-review {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          padding: 0 28px;
          color: #51483f;
          font-size: 13px;
          white-space: nowrap;
        }

        .guest-stars {
          color: #d49b36;
          letter-spacing: 2px;
        }

        .guest-dot {
          color: #b77945;
        }

        @keyframes guest-reviews-move {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @media (prefers-reduced-motion: reduce) {
          .guest-reviews-track {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
