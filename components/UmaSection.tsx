import React from "react";
import "./UmaSection.css";

const highlights = [
  {
    name: "Launched",
    desc: "January 2016, by Government Resolution, Maharashtra",
    langs: "Marathi · English",
    link: null,
  },
  {
    name: "Recent Developments",
    desc: "Presentation by Kolhapur Institute of Technology interns to Dharashiv Collector — well-received",
    link: "Read more →",
  },
  {
    name: "New Initiatives",
    desc: "Content to be added.",
    link: null,
  },
  {
    name: "Annual Reports",
    desc: null,
    link: "Open All Reports →",
  },
];

export default function UMASection() {
  return (
    <>
      {/* ── TOP: What is UMA ── */}
      <section className="uma-section">
        <div className="uma-inner">
          <p className="uma-eyebrow">What is UMA</p>
          <h1 className="uma-title">Rooting education in<br />Maharashtra's reality</h1>

          <p className="uma-lead">
            Unnat Maharashtra Abhiyan (UMA) was launched in January 2016 to transform
            higher and technical education by directly linking it with Maharashtra's local
            development challenges.
          </p>
          <p className="uma-lead">
            Implemented by CTARA, IIT Bombay, UMA aims to build an independent public
            knowledge infrastructure that supports socio-economic and cultural
            development — especially for the bottom 80% of society.
          </p>

          <p className="uma-subheading">Our Mission</p>
          <div className="uma-cards">
            <div className="uma-card">
              <p className="uma-card-title">Demand-Driven Research</p>
              <p className="uma-card-desc">
                Enable citizens, elected representatives, and state agencies to access
                institutions for feasibility studies, evaluation, and innovative design.
              </p>
            </div>
            <div className="uma-card">
              <p className="uma-card-title">Alignment with Development</p>
              <p className="uma-card-desc">
                Align higher education curricula and research with real-world development
                outcomes and train students as future development professionals.
              </p>
            </div>
          </div>

          <p className="uma-how-title">How UMA Works</p>
          <p className="uma-how-body">
            The program operates through case study courses, curriculum reform,
            internships, faculty training, and collaborations with government agencies —
            making students active participants in solving real development challenges.
          </p>

          <div className="uma-links">
            <a href="#" className="uma-link">Our Origins &amp; Journey →</a>
            <a href="#" className="uma-link">Writings on Education &amp; Development →</a>
          </div>
        </div>
      </section>

      {/* ── BOTTOM: Video + Key Highlights ── */}
      <section className="intro-section">
        <div className="intro-inner">
          {/* Left — video */}
          <div>
            <div className="intro-video-wrap">
              <iframe
                src="https://www.youtube.com/embed/your-video-id"
                title="Unnat Maharashtra Abhiyan Introduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <div className="intro-video-label">
                <p className="intro-video-title">Unnat Maharashtra Abhiyan</p>
                <p className="intro-video-sub">Introduction</p>
              </div>
            </div>

            <blockquote className="intro-quote">
              <p>
                "Science is not just limited to laboratories and big scientific discoveries.
                It may be studied in the outside world, using sound and systematic methods."
              </p>
              <cite>— Prof. Milind Sohoni, CTARA, IIT Bombay</cite>
            </blockquote>
          </div>

          {/* Right — highlights */}
          <div>
            <h2 className="highlights-label">Key Highlights</h2>

            {highlights.map((h, i) => (
              <div className="highlight-item" key={i}>
                <div className="highlight-icon">
                  <svg viewBox="0 0 24 24">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                </div>
                <div>
                  <p className="highlight-name">{h.name}</p>
                  {h.desc && <p className="highlight-desc">{h.desc}</p>}
                  {h.langs && <p className="highlight-langs">{h.langs}</p>}
                  {h.link && <a href="#" className="highlight-link">{h.link}</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}