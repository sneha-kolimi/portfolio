import './Skills.css';

const skillCategories = [
  {
    id: 1,
    category: 'Languages',
    skills: ['Go lang', 'Python', 'JavaScript', 'TypeScript']
  },
  {
    id: 2,
    category: 'Frontend',
    skills: ['React', 'React Native', 'Flutter', 'Tailwind CSS']
  },
  {
    id: 3,
    category: 'Backend & Database',
    skills: ['PostgreSQL', 'MongoDB', 'SQL', 'Apache Kafka']
  },
  {
    id: 4,
    category: 'DevOps & Infrastructure',
    skills: ['Docker', 'Kubernetes', 'Nginx', 'Keycloak']
  }
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div key={category.id} className="skill-category">
              <h3>{category.category}</h3>
              <div className="skill-list">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
