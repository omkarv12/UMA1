"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    image: "/umaslider11.png",
  },
  {
    image: "/umaslider11.png",
  },
  {
    image: "/umaslider11.png",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  // auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero">

      {slides.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide ${i === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="hero-overlay">

            <div className="hero-content">
              <p className="hero-sub">
                Since 2016 · Govt. of Maharashtra & IIT Bombay
              </p>

              <h1>
                Unnat Maharashtra <br />
                Abhiyan
              </h1>

              <h2>उन्नत महाराष्ट्र अभियान</h2>

              <p className="hero-desc">
                A program of the Department of Higher and Technical Education,
                Govt. of Maharashtra, implemented by IIT Bombay — bridging higher
                education institutions with the development needs of Maharashtra's
                communities.
              </p>

              <button className="hero-btn">Explore More</button>
            </div>

          </div>
        </div>
      ))}

      {/* controls */}
      <button className="hero-prev" onClick={() => setIndex((index - 1 + slides.length) % slides.length)}>‹</button>
      <button className="hero-next" onClick={() => setIndex((index + 1) % slides.length)}>›</button>

    </div>
  );
}