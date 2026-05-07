const districts = [
  'Ratnagiri', 'Sindhudurg', 'Dharashiv', 'Nashik', 'Nanded',
  'Yavatmal', 'Kolhapur', 'Parbhani', 'Sambhajinagar', 'Jalgaon', 'Nagpur',
];

const institutes = [
  { name: 'Kankavli College of Engineering', district: 'Sindhudurg', type: 'Engineering', status: 'APAV Active' },
  { name: 'Govt. College of Engineering, Karad', district: 'Satara', type: 'Engineering', status: 'APAV Active' },
  { name: 'Ratnagiri Engineering College', district: 'Ratnagiri', type: 'Engineering', status: 'APAV Active' },
  { name: 'D. Y. Patil College of Engineering, Kolhapur', district: 'Kolhapur', type: 'Engineering', status: 'APAV Active' },
  { name: 'MGM College of Engineering, Nanded', district: 'Nanded', type: 'Engineering', status: 'MoU Partner' },
  { name: 'Shram Sadhana Polytechnic, Kolhapur', district: 'Kolhapur', type: 'Polytechnic', status: 'MoU Partner' },
  { name: 'KBC North Maharashtra University (affiliated colleges)', district: 'Jalgaon & Dhule', type: 'University', status: 'MoU Partner' },
  { name: 'Govt. Polytechnic, Osmanabad', district: 'Dharashiv', type: 'Polytechnic', status: 'APAV Active' },
  { name: 'Deogiri College of Engineering, Aurangabad', district: 'Sambhajinagar', type: 'Engineering', status: 'APAV Active' },
  { name: 'VIT, Nagpur (affiliated institute)', district: 'Nagpur', type: 'Engineering', status: 'MoU Partner' },
  { name: 'PVPIT, Budhgaon', district: 'Sangli', type: 'Engineering', status: 'APAV Active' },
];

export default function Institutes() {
  return (
    <section className="institutes-section">
      {/* Top: Header + Stats Card */}
      <div className="institutes-top">
        <div className="institutes-header">
          <span className="institutes-eyebrow">OUR NETWORK</span>
          <h2 className="institutes-title">Participating Institutes</h2>
          <p className="institutes-subtitle">
            UMA works with institutions that have made a commitment to ground their engineering
            and technical education in the realities of rural Maharashtra. Participating colleges
            run the APAV credit course, carry out district-level field work, and contribute to a
            growing knowledge base on water, energy, agriculture, and livelihoods.
          </p>
        </div>

        <div className="institutes-stat-card">
          <div className="institutes-stat-number">11+</div>
          <div className="institutes-stat-label">Active Colleges in 2024–25</div>
          <div className="institutes-districts">
            {districts.map((d) => (
              <span key={d} className="institutes-district-pill">{d}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="institutes-table-wrap">
        <table className="institutes-table">
          <thead>
            <tr className="institutes-thead-row">
              <th className="institutes-th">Institution</th>
              <th className="institutes-th">District</th>
              <th className="institutes-th">Type</th>
              <th className="institutes-th">Status</th>
            </tr>
          </thead>
          <tbody>
            {institutes.map((inst, i) => (
              <tr key={i} className="institutes-tbody-row">
                <td className="institutes-td institutes-td-name">{inst.name}</td>
                <td className="institutes-td">{inst.district}</td>
                <td className="institutes-td">{inst.type}</td>
                <td className="institutes-td">
                  <span className={`institutes-status ${inst.status === 'APAV Active' ? 'status-apav' : 'status-mou'}`}>
                    {inst.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer note */}
      <p className="institutes-footnote">
        <em>
          This list is indicative and being updated. For the full and current list of participating
          institutes, please contact the UMA team. New colleges are invited to join —{' '}
          <a href="#apply" className="institutes-footnote-link">see how to apply →</a>
        </em>
      </p>
    </section>
  );
}