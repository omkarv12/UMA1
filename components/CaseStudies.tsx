"use client";

import { useState } from "react";

export default function CaseStudies() {
  const [active, setActive] = useState("All");

  const filters = ["All", "Water & Sanitation", "Livelihoods"];

  const data = [
    {
      category: "Livelihoods",
      title: "Auto-rickshaw service conditions in Ratnagiri city",
    },
    {
      category: "Water & Sanitation",
      title: "Seawater intrusion in Guhagar coastal aquifer",
    },
  ];

  const filtered =
    active === "All"
      ? data
      : data.filter((item) => item.category === active);

  return (
    <section className="case-section">
      <div className="container">
        <h2>Case Studies</h2>

        {/* Filters */}
        <div>
          {filters.map((f) => (
            <button key={f} onClick={() => setActive(f)}>
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div>
          {filtered.map((item, i) => (
            <div key={i}>
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="case-footer">
          <div className="years">
            <button>2022–23</button>
            <button>2023–24</button>
          </div>

          <button>All case studies →</button>
        </div>
      </div>
    </section>
  );
}