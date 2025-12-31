import './Education.css';

const educationData = [
  {
    id: 1,
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Keshav Memorial Institute of Technology',
    period: '2021-2025',
    details: 'Completed B.Tech from KMIT with an academic score of 85%',
    score: '85%'
  },
  {
    id: 2,
    degree: 'Intermediate (MPC)',
    institution: 'State Board',
    period: '2019-2020',
    details: 'Achieved 92.6% in Intermediate (MPC) from the State Board',
    score: '92.6%'
  }
];

export default function Education() {
  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education-grid">
          {educationData.map((edu) => (
            <div key={edu.id} className="education-card">
              <div className="education-icon">🎓</div>
              <h3>{edu.degree}</h3>
              <p className="institution">{edu.institution}</p>
              <p className="period">{edu.period}</p>
              <p className="details">{edu.details}</p>
              <div className="score-badge">{edu.score}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
