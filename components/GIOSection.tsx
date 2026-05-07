import React from "react";
import "./GIOSection.css";

const features = [
  { icon: "📍", name: "GIS & Data Analysis", desc: "Mapping of departmental programs, 122 villages, road networks, and PCI surveys using QGIS and field tools." },
  { icon: "📄", name: "Maps & Documents for Governance", desc: "Thematic maps and analytical documents to support departmental planning and reporting in Ratnagiri and Dharashiv." },
  { icon: "🎓", name: "College Internship Coordination", desc: "Linking local HEIs with ZP for internships on rural surveys, water supply studies, and agricultural data collection." },
  { icon: "👥", name: "Collaborative Research", desc: "Topical research in partnership with IIT Bombay on infrastructure, water, and agriculture challenges at the district level." },
];

const metrics = [
  { number: "9,600+", label: "Students in APAV Course (2024–25)", desc: "Enrolled across Maharashtra, studying local issues through systematic field methods as part of NEP 2020 credits." },
  { number: "122",    label: "Villages GIS-Mapped in Ratnagiri", desc: "Village-level GIS data collected, PCI road app tested, and road condition maps distributed to schools — all through the GIO pilot." },
  { number: "₹3.4cr+", label: "Total Expenditure on UMA Activities", desc: "Spanning government funds (GoM), Zilla Parishad contributions, MSFDA, MKCL, GISE-hub IITB, and institutional resources since 2016." },
  { number: "20+",   label: "Gram Panchayats Engaged in Studies", desc: "GPDP supported in Nanded, Jalgaon, Amalner; water scarcity assessments in 20 villages in Ratnagiri." },
  { number: "5",     label: "Sectors of Active Work", desc: "Water, energy, roads, rural livelihoods (MSMEs), and governance — through internships, projects, and policy research." },
  { number: "6",     label: "Regional Faculty Training Batches", desc: "Workshops in Marathwada, Vidarbha, Kolhapur, Nandurbar, Nashik, and Solapur for polytechnic and engineering faculty." },
];

export default function GIOSection() {
  return (
    <>
      <section className="gio-section">
        <div className="gio-inner">
          <div>
            <p className="gio-label">New Job Profiles</p>
            <h2 className="gio-title">Geographic Information Officer</h2>
            <p className="gio-body">The GIO pilot began in Ratnagiri in May 2023 — placing a trained GIS professional within the CEO's Zilla Parishad office to support data-driven district governance.</p>
            <p className="gio-body">The success led to replication in Dharashiv, where the District Collector placed a GIO using their own funding, with IIT-UMA providing design and technical support.</p>
            <p className="gio-body"><em>Shri Keerthi Kiran Pujar, IAS, CEO Ratnagiri ZP, has recommended the GIO position to the Secretary, Planning, GoM.</em></p>
            <p className="gio-body">Further, the positions of <strong>Agricultural Information Officer</strong> and <strong>Energy Information Officer</strong> are being developed through cases.</p>
            <a href="#" className="gio-btn">Read the GIO Note</a>
          </div>

          <div className="gio-features">
            {features.map((f, i) => (
              <div className="feature-card" key={i}>
                <div className="feature-icon">{f.icon}</div>
                <div>
                  <p className="feature-name">{f.name}</p>
                  <p className="feature-desc">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="impact-section">
        <div className="impact-inner">
          <p className="impact-eyebrow">Impact</p>
          <h2 className="impact-title">A Decade of Development-Linked Learning</h2>
          <p className="impact-sub">From 12 colleges in 2017 to thousands of students across Maharashtra — UMA's scale reflects a growing ecosystem of development-focused education.</p>
          <div className="metrics-grid">
            {metrics.map((m, i) => (
              <div className="metric-cell" key={i}>
                <div className="metric-number">{m.number}</div>
                <p className="metric-label">{m.label}</p>
                <p className="metric-desc">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}