"use client";

export default function APAVSection() {
  return (
    <section className="apav-section">

      {/* Top Header */}
      <div className="apav-top">
        <p className="apav-eyebrow">CASE STUDY APPROACH FOR DEGREE COLLEGES</p>
        <h1 className="apav-title">Aapale Prashna Aapale Vidnyan</h1>
        <p className="apav-subtitle">
          Our questions, our science — a course that takes students to the field to study
          development challenges using systematic methods.
        </p>
      </div>

      {/* Main Card */}
      <div className="apav-card">

        {/* LEFT COLUMN */}
        <div className="apav-left">
          <h2 className="apav-what">What is APAV?</h2>
          <p className="apav-marathi">आपले प्रश्न आपले विज्ञान</p>

          <p>
            In any modern society, the surrounding reality should be studied, documented and
            analysed to produce knowledge for informed choices by individuals and institutions.
            In Maharashtra, there is an explicit gap of such knowledge at the local level — we
            rarely see evidence-based discourse on local development issues. This necessitates
            exploring alternative approaches to build a knowledge base.
          </p>
          <p>
            <em>आपले प्रश्न आपले विज्ञान</em> (APAV) is an initiative to facilitate the generation
            of local knowledge products using science — scientific methods — as a tool. It is
            operationalised through regional higher education institutes across the state. We make
            students step outside the classroom and engage with their surroundings in a constructive
            manner through systematic study, helping them develop interdisciplinary skills in
            fieldwork, documentation, analysis and report writing.
          </p>
          <p>
            We mobilise regional higher education institutes — using existing provisions in curricula
            and academic frameworks — to ensure participation of students and faculty. Our team at
            IITB has designed modules for students to conduct studies on selected topics, and for
            faculty to guide them. Our offerings include the <strong>APAV case study course</strong>,
            APAV internships, and the MSFDA–IITB training programme on experiential learning.
          </p>
          <p>
            We are also open to — and looking forward to — collaborating with NGOs, CSOs, or action
            groups working on generating local knowledge products in their domain of work.
          </p>
          <p>
            Topics range from 'Balance sheet of a vegetable seller' and 'Nursery operations' to
            'Solid waste in Chiplun' and 'Kharland reclamation in Jakimiriya village'. Each case
            study is grounded in the student's own district and community.
          </p>
          <p>
            The 2-credit course includes <strong>video recorded lectures available in both Marathi
            and English</strong>, and has been adopted by several universities under NEP 2020.
          </p>

          <div className="apav-buttons">
            <button className="btn-primary">▶ Watch APAV Videos</button>
            <button className="btn-outline">Course Content (English)</button>
            <button className="btn-outline">Course Content (Marathi)</button>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="apav-right">

          {/* Stats Grid */}
          <div className="stats-grid">
            <div className="stat-box">
              <span className="stat-num">9,600+</span>
              <span className="stat-label">Students enrolled in 2024–25</span>
            </div>
            <div className="stat-box">
              <span className="stat-num">15</span>
              <span className="stat-label">
                <a href="#" className="stat-link">Participating Institutes</a>
              </span>
            </div>
            <div className="stat-box">
              <span className="stat-num">4+</span>
              <span className="stat-label">
                <a href="#" className="stat-link">Universities with APAV credit course</a>
              </span>
            </div>
            <div className="stat-box">
              <span className="stat-num">5,000+</span>
              <span className="stat-label">Students confirmed in 2023–24 semester</span>
            </div>
          </div>

          {/* Case Study Topics */}
          <div className="topics-block">
            <p className="topics-heading">SAMPLE CASE STUDY TOPICS →</p>
            <ul className="topics-list">
              <li>Balance sheet of a vegetable seller</li>
              <li>Auto-rickshaw service in Ratnagiri city</li>
              <li>Solid waste management in Chiplun</li>
              <li>Seawater intrusion in Guhagar coastal aquifer</li>
              <li>Fishing industry in Devgad — a comparative study</li>
              <li>Rehabilitation of flood-affected women in Mahad</li>
            </ul>
          </div>

          {/* Year Filter */}
          <div className="year-block">
            <p className="year-heading">ALL CASE STUDIES BY STUDENTS</p>
            <div className="year-pills">
              {["2022–23", "2023–24", "2024–25", "2025–26"].map((y) => (
                <button key={y} className="year-pill">{y}</button>
              ))}
            </div>
            <a href="#" className="view-all">View all →</a>
          </div>

        </div>
      </div>
    </section>
  );
}