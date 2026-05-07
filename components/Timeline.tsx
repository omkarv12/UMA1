"use client";
import { useEffect } from "react";

const timelineData = [
  {
    year: "2011",
    title: "Precursor to UMA — TDSC",
    description:
      "Before UMA was TDSC — a resource centre for providing technology-based solutions for the development sector, established at CTARA, IIT Bombay.",
  },
  {
    year: "2016",
    title: "Founding & First Government Resolution",
    description:
      "UMA launched in January 2016. Twelve private engineering colleges empaneled by July 2017.",
  },
  {
    year: "2019",
    title: "State Funding Begins & WRD Partnership",
    description:
      "Government of Maharashtra begins funding. Colleges assess village plans under Jalyukta Shivar Abhiyan.",
  },
  {
    year: "2020–21",
    title: "Pandemic Adaptation & GPDP Support",
    description:
      "UMA pivots to online engagement — webinars and GPDP support for Gram Panchayats.",
  },
  {
    year: "2021–22",
    title: "APAV Pilot & MSME Engagement",
    description:
      "APAV conceptualised. Sector studies and demand-driven academic projects begin.",
  },
  {
    year: "2022–23",
    title: "GIS Portal & APAV Rollout",
    description:
      "GIS web portal built. Water scarcity assessed in Ratnagiri villages.",
  },
  {
    year: "2023–24",
    title: "APAV as Credit Course",
    description:
      "APAV redesigned as a formal credit course. 5000+ students onboarded.",
  },
  {
    year: "2024–25",
    title: "9,600 Students & Expansion",
    description:
      "APAV expanded across institutes with nearly 9,600 students.",
  },
  {
    year: "2025–26",
    title: "Scaling & Community Linkages",
    description:
      "New agriculture and irrigation courses with stronger community connections.",
  },
];

export default function Timeline() {
  useEffect(() => {
    const items = document.querySelectorAll(".timeline-item");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((item) => observer.observe(item));
  }, []);

  return (
    <section className="timeline-section">
      <h2 className="timeline-heading">
        Nine Years of Building Bridges
      </h2>
      <p className="timeline-subheading">
        From a seed idea at CTARA to a state-wide program with thousands of students.
      </p>

      <div className="timeline">
        {timelineData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-year">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}