const resourceSections = [
  {
    icon: '🎬',
    title: 'APAV Course — Videos & Content',
    items: [
      { label: 'APAV Video Lecture Playlist (YouTube)', tag: 'Video', tagColor: 'tag-video', href: '#' },
      { label: 'Course Content — English', tag: 'Course', tagColor: 'tag-course', href: '#' },
      { label: 'Course Content — Marathi', tag: 'मराठी', tagColor: 'tag-marathi', href: '#' },
      { label: 'APAV Case Study Report 2022–23', tag: 'PDF', tagColor: 'tag-pdf', href: '#' },
    ],
  },
  {
    icon: '⚙️',
    title: 'Engineering Courses & Modules',
    items: [
      { label: 'Agricultural Feeder — Course Note', tag: 'Doc', tagColor: 'tag-doc', href: '#' },
      { label: 'Industrial Feeder — Course Note', tag: 'Doc', tagColor: 'tag-doc', href: '#' },
      { label: 'P2 Irrigation Course Note', tag: 'Doc', tagColor: 'tag-doc', href: '#' },
      { label: 'GIS & Electrical Engineering Presentations', tag: 'PDF', tagColor: 'tag-pdf', href: '#' },
    ],
  },
  {
    icon: '📊',
    title: 'Reports & Publications',
    items: [
      { label: 'UMA Annual Report 2024–25', tag: 'PDF', tagColor: 'tag-pdf', href: '#' },
      { label: 'Engineering Education Outcomes in Maharashtra (GIPE)', tag: 'PDF', tagColor: 'tag-pdf', href: '#' },
      { label: 'APAV Evaluation — Case Study Exercise Note', tag: 'PDF', tagColor: 'tag-pdf', href: '#' },
      { label: 'UMA Brief Report 2016 to Date', tag: 'PDF', tagColor: 'tag-pdf', href: '#' },
    ],
  },
  {
    icon: '📋',
    title: 'Policy & Government Documents',
    items: [
      { label: 'UMA on DTE Maharashtra Website', tag: 'Link', tagColor: 'tag-link', href: '#' },
      { label: 'GR Instituting UMA (Marathi)', tag: 'PDF', tagColor: 'tag-pdf', href: '#' },
      { label: 'GR Instituting UMA (English Translation)', tag: 'PDF', tagColor: 'tag-pdf', href: '#' },
      { label: 'NEP 2020 — Related Curriculum GRs', tag: 'Doc', tagColor: 'tag-doc', href: '#' },
    ],
  },
];

export default function Resources() {
  return (
    <section className="resources-section">
      <div className="resources-header">
        <span className="resources-eyebrow">OPEN ACCESS</span>
        <h2 className="resources-title">Teaching Resources & Materials</h2>
        <p className="resources-subtitle">
          All UMA teaching materials are freely accessible. Faculty, students, and
          institutions are encouraged to use and adapt these resources.
        </p>
      </div>

      <div className="resources-grid">
        {resourceSections.map((section) => (
          <div className="resource-card" key={section.title}>
            <div className="resource-card-header">
              <span className="resource-card-icon">{section.icon}</span>
              <h3 className="resource-card-title">{section.title}</h3>
            </div>
            <ul className="resource-list">
              {section.items.map((item) => (
                <li className="resource-item" key={item.label}>
                  <a href={item.href} className="resource-item-link">
                    <span className="resource-item-label">{item.label}</span>
                    <span className={`resource-tag ${item.tagColor}`}>{item.tag}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}