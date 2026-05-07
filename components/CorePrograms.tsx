"use client";

export default function CorePrograms() {
  return (
    <section className="programs-section">

      {/* HEADER */}
      <div className="programs-header">
        <p className="programs-label">CORE PROGRAMS</p>
        <h2>Transforming Education Through Action</h2>
        <p className="programs-desc">
          UMA operates across three broad tracks — curriculum reform, field engagement,
          and institutional partnerships.
        </p>
      </div>

      {/* GRID */}
      <div className="programs-grid">

        {/* CARD 1 */}
        <div className="program-card">
          <h3>Credit Course</h3>
          <h4>Aapale Prashna Aapale Vidnyan</h4>
          <p className="marathi">आपले प्रश्न आपले विज्ञान · APAV</p>

          <p>
            A course that takes students outside the classroom to engage with
            real-world environments through systematic field study.
          </p>

          <div className="tags">
            <span>2-Credit Course</span>
            <span>Marathi & English</span>
            <span>NEP 2020</span>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="program-card">
          <h3>College Engagement</h3>
          <h4>Engineering College Engagement</h4>

          <p>
            UMA partners with engineering colleges and polytechnics across Maharashtra
            through internships, workshops, and development projects.
          </p>

          <div className="tags">
            <span>Internships</span>
            <span>Faculty Training</span>
            <span>District Projects</span>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="program-card">
          <h3>New Job Profile</h3>
          <h4>Geographic Information Officer</h4>

          <p>
            A new career pathway for engineers within Zilla Parishads to support
            planning using GIS mapping of villages and infrastructure.
          </p>

          <div className="tags">
            <span>GIS Mapping</span>
            <span>Zilla Parishad</span>
            <span>Fresh Graduates</span>
          </div>
        </div>

      </div>

    </section>
  );
}