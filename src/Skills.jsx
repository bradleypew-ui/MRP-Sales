import './Skills.css'

const skillCategories = [
  {
    title: 'Sales',
    skills: [
      { name: 'CRM & Lead Management', level: 90 },
      { name: 'Account Management', level: 85 },
      { name: 'Negotiation', level: 88 },
      { name: 'Pipeline Development', level: 82 },
    ],
  },
  {
    title: 'MRP & Operations',
    skills: [
      { name: 'MRP/ERP Systems', level: 92 },
      { name: 'Demand Planning', level: 87 },
      { name: 'Supply Chain Strategy', level: 80 },
      { name: 'Inventory Optimization', level: 84 },
    ],
  },
  {
    title: 'Technical',
    skills: [
      { name: 'Data Analysis', level: 78 },
      { name: 'Sales Forecasting', level: 86 },
      { name: 'Process Automation', level: 75 },
      { name: 'BI & Reporting', level: 80 },
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <p className="skills-subtitle">Core competencies across sales, operations, and technology</p>
      <div className="skills-grid">
        {skillCategories.map((category) => (
          <div key={category.title} className="skill-category">
            <h3>{category.title}</h3>
            <ul className="skill-list">
              {category.skills.map((skill) => (
                <li key={skill.name} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                  <div className="skill-bar">
                    <div
                      className="skill-bar-fill"
                      style={{ width: `${skill.level}%` }}
                      role="progressbar"
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={skill.name}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
