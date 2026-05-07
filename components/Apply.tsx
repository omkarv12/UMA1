const steps = [
  {
    number: 1,
    title: 'Express Interest',
    description: (
      <>
        Write to{' '}
        <a href="mailto:uma.iitbombay@gmail.com" className="apply-link">
          uma.iitbombay@gmail.com
        </a>{' '}
        or contact the CTARA–UMA team. Share your institution's profile — district, type
        (engineering/polytechnic/arts & science), and existing development-sector engagement.
      </>
    ),
  },
  {
    number: 2,
    title: 'Orientation & Review',
    description:
      "UMA will schedule an orientation session (online or in-person) for your faculty. A review of your curriculum and local field opportunities will help identify the best mode of participation.",
  },
  {
    number: 3,
    title: 'Faculty Training Workshop',
    description:
      'Participating faculty attend a UMA training workshop — covering the APAV pedagogy, case study methodology, field data collection, and how to conduct local development reviews with students.',
  },
  {
    number: 4,
    title: 'MoU & Enrolment',
    description:
      'A Memorandum of Understanding is signed between your institution and CTARA/IIT Bombay. Students are formally enrolled in the APAV course for credit in the following semester.',
  },
  {
    number: 5,
    title: 'Field Work & Mentorship',
    description:
      "Students carry out field studies in local villages with mentorship from UMA faculty at IIT Bombay. Case studies are reviewed and published in UMA's online repository.",
  },
];

const eligibility = [
  'Government and aided engineering colleges (AICTE-affiliated)',
  'Polytechnic institutes (MSBTE-affiliated)',
  'Arts, Science & Commerce colleges in rural districts',
  'Institutions with interest in community/development engagement',
  'Faculty willing to attend UMA training workshops',
];

export default function Apply() {
  return (
    <section className="apply-section">
      <div className="apply-inner">
        {/* Left Column */}
        <div className="apply-left">
          <span className="apply-eyebrow">JOIN THE PROGRAM</span>
          <h2 className="apply-title">Applying to UMA</h2>
          <p className="apply-subtitle">
            UMA invites colleges and universities across Maharashtra to participate in its
            programs — from running the APAV credit course to hosting field internships and
            training workshops.
          </p>

          <div className="apply-steps">
            {steps.map((step, index) => (
              <div className="apply-step" key={step.number}>
                <div className="apply-step-left">
                  <div className="apply-step-number">{step.number}</div>
                  {index < steps.length - 1 && <div className="apply-step-line" />}
                </div>
                <div className="apply-step-content">
                  <h3 className="apply-step-title">{step.title}</h3>
                  <p className="apply-step-desc">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column — CTA Card */}
        <div className="apply-right">
          <div className="apply-cta-card">
            <h3 className="apply-cta-title">Ready to participate?</h3>
            <p className="apply-cta-text">
              UMA is actively onboarding engineering colleges, polytechnics, and arts & science
              colleges across Maharashtra. Whether you are in Vidarbha, Marathwada, Konkan, or
              Western Maharashtra — your institution's local knowledge is an asset.
            </p>

            <a href="mailto:uma.iitbombay@gmail.com" className="apply-cta-btn">
              Write to UMA Team →
            </a>

            <p className="apply-cta-or">
              or visit{' '}
              <a href="https://ctara.iitb.ac.in/en/uma" className="apply-cta-visit" target="_blank" rel="noreferrer">
                ctara.iitb.ac.in/en/uma
              </a>
            </p>

            <div className="apply-eligibility">
              <p className="apply-eligibility-label">WHO CAN APPLY?</p>
              <ul className="apply-eligibility-list">
                {eligibility.map((item) => (
                  <li key={item} className="apply-eligibility-item">
                    <span className="apply-check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}