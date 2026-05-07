import styles from './People.module.css'; // or use global CSS class names directly
<section id="people" className="people-section py-24 px-6 max-w-6xl mx-auto"></section>
const facultyData = [
  {
    initials: 'MS',
    name: 'Prof. Milind Sohoni',
    role: 'Principal Investigator · CTARA, IIT Bombay',
    bio: 'Conceptualiser of APAV and UMAs pedagogy. Works on systems approaches to development, water, and infrastructure.',
    image: '/milind.jpg',
  },
  {
    initials: 'PJ',
    name: 'Prof. Priya Jadhav',
    role: 'Principal Investigator · CTARA, IIT Bombay',
    bio: 'Leads field engagement and institutional partnerships across Maharashtras higher education institutions.',
    image: '/priyamaam.jpg',
  },
];

const projectTeam = [
  'Dr. Gopal Chavan',
  'Mr. Chirag M',
  'Ms. Bhagyashree Patil',
  'Mr. Tejas Nagotkar',
  'Ms. Tanaya Pangerkar',
  'Ms. Sejal Katrat',
];

export default function People() {
  return (
    <section className="people-section">
      <div className="people-header">
        <span className="people-eyebrow">THE UMA TEAM</span>
        <h2 className="people-title">
          Faculty and field professionals who have built and sustained this program since 2016.
        </h2>
      </div>

      {/* Faculty Cards */}
      <div className="faculty-grid">
        {facultyData.map((person) => (
          <div className="faculty-card" key={person.name}>
            <div className="faculty-avatar">
  <img src={person.image} alt={person.name} />
</div>
            <h3 className="faculty-name">{person.name}</h3>
            <p className="faculty-role">{person.role}</p>
            <p className="faculty-bio">{person.bio}</p>
          </div>
        ))}
      </div>

      {/* Project Team */}
      <div className="project-team-section">
        <span className="people-eyebrow">PROJECT TEAM 2025–26</span>
        <div className="project-team-grid">
          {projectTeam.map((member) => (
            <div className="project-team-card" key={member}>
              <span className="project-team-name">{member}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}