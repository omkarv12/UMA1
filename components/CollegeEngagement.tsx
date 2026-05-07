"use client";

import { useState } from "react";

const FILTERS = ["All", "Water & Sanitation", "Livelihoods", "Infrastructure", "Environment"];

const CASE_STUDIES = [
  {
    id: 1,
    district: "RATNAGIRI",
    title: "Mangrove changes & community perspectives in Taramumbari",
    description:
      "Studying the change in mangrove cover and the local community's attitude toward its conservation.",
    college: "S.H. Kelkar College, Devgad",
    category: "Environment",
    accent: "green",
  },
  {
    id: 2,
    district: "RATNAGIRI",
    title: "Seawater intrusion in Guhagar coastal aquifer",
    description:
      "Impact assessment on irrigation water quality from seawater ingress in the coastal aquifer.",
    college: "Khare, Dhere, Bhosale College, Guhagar",
    category: "Water & Sanitation",
    accent: "green",
  },
  {
    id: 3,
    district: "RATNAGIRI",
    title: "Solid waste management in Chiplun urban & rural settlements",
    description:
      "Comparative analysis of solid waste collection, segregation, and disposal in urban and rural areas.",
    college: "D.B.J. College, Chiplun",
    category: "Infrastructure",
    accent: "green",
  },
  {
    id: 4,
    district: "RATNAGIRI",
    title: "Auto-rickshaw service conditions in Ratnagiri city",
    description:
      "Studying the operational economics, fleet condition, and livelihood of auto-rickshaw drivers.",
    college: "Gogte Joglekar College, Ratnagiri",
    category: "Livelihoods",
    accent: "blue",
  },
  {
    id: 5,
    district: "MAHAD, RAIGAD",
    title: "Rehabilitation of flood-affected women in Mahad",
    description:
      "Documenting the 2021 flood impact and efforts for livelihood and social empowerment of affected women.",
    college: "Dr. Babasaheb Ambedkar College, Mahad",
    category: "Livelihoods",
    accent: "blue",
  },
  {
    id: 6,
    district: "SINDHUDURG",
    title: "Kharland reclamation & employment generation in Jakimirya",
    description:
      "How Jakimirya village uses kharland (saline tracts) to generate employment and address rural unemployment.",
    college: "Mumbai University, Ratnagiri Sub-centre",
    category: "Livelihoods",
    accent: "orange",
  },
  {
    id: 7,
    district: "SINDHUDURG",
    title: "Health problems in Humbrat village, Kankavli taluka",
    description:
      "Field study on prevalent health issues, access to healthcare facilities, and community awareness.",
    college: "Kankavli College, Kankavli",
    category: "Infrastructure",
    accent: "orange",
  },
  {
    id: 8,
    district: "RATNAGIRI",
    title: "Fishing industry in Devgad — a comparative study",
    description:
      "Comparative economics and practices of fishing in Devgad, covering fleet, income, and market linkages.",
    college: "S.H. Kelkar College, Devgad",
    category: "Livelihoods",
    accent: "blue",
  },
  {
    id: 9,
    district: "RATNAGIRI",
    title: "Kokam processing industry — economics & process",
    description:
      "Understanding the value chain, economics, and production processes of Kokam-based agro-processing businesses.",
    college: "Dnyandeep College, Khed",
    category: "Livelihoods",
    accent: "green",
  },
];

const YEARS = ["2022–23", "2023–24", "2024–25", "2025–26"];

const PIN_COLORS: Record<string, string> = {
  green: "#dc2626",
  blue: "#2563eb",
  orange: "#f97316",
};

const ACCENT_BORDERS: Record<string, string> = {
  green: "#0f766e",
  blue: "#2563eb",
  orange: "#f97316",
};

export default function CaseStudies() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeYear, setActiveYear] = useState<string | null>(null);

  const filtered =
    activeFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) => cs.category === activeFilter);

  return (
    <section className="cs-section">
      <div className="cs-grid-bg" aria-hidden="true" />

      <div className="cs-container">
        {/* Header */}
        <div className="cs-header">
          <span className="cs-label">Field Work</span>
          <h2 className="cs-heading">Case Studies from the Field</h2>
          <p className="cs-subtitle">
            Students work on real problems in their own districts — producing
            documented case studies that build a public knowledge base for
            Maharashtra&apos;s development.
          </p>
        </div>

        {/* Category Filters */}
        <div className="cs-filters" role="group" aria-label="Filter by category">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`cs-filter-btn${activeFilter === f ? " active" : ""}`}
              onClick={() => setActiveFilter(f)}
              aria-pressed={activeFilter === f}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Cards Grid */}
        <div className="cs-grid">
          {filtered.map((cs) => (
            <article
              key={cs.id}
              className="cs-card"
              style={
                { "--accent": ACCENT_BORDERS[cs.accent] } as React.CSSProperties
              }
            >
              <div className="cs-card-inner">
                <div className="cs-district">
                  <svg
                    className="cs-pin"
                    viewBox="0 0 12 16"
                    fill={PIN_COLORS[cs.accent]}
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M6 0C3.24 0 1 2.24 1 5c0 3.75 5 11 5 11s5-7.25 5-11c0-2.76-2.24-5-5-5zm0 6.5C5.17 6.5 4.5 5.83 4.5 5S5.17 3.5 6 3.5 7.5 4.17 7.5 5 6.83 6.5 6 6.5z" />
                  </svg>
                  <span>{cs.district}</span>
                </div>
                <h3 className="cs-card-title">{cs.title}</h3>
                <p className="cs-card-desc">{cs.description}</p>
                <span className="cs-card-college">{cs.college}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Footer */}
        <div className="cs-footer">
          <div className="cs-footer-left">
            <span className="cs-footer-label">Browse by Year</span>
            <div className="cs-year-filters" role="group" aria-label="Filter by year">
              {YEARS.map((y) => (
                <button
                  key={y}
                  className={`cs-year-btn${activeYear === y ? " active" : ""}`}
                  onClick={() => setActiveYear(activeYear === y ? null : y)}
                  aria-pressed={activeYear === y}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
          <a href="#" className="cs-cta-btn">
            All case studies by students
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
