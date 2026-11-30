
const skills = [
  {
    name: "HTML",
    category: "Frontend"
  },
  {
    name: "CSS",
    category: "Frontend"
  },
  {
    name: "JavaScript",
    category: "Frontend"
  },
  {
    name: "React.js",
    category: "Frontend"
  },
  {
    name: "Git & GitHub",
    category: "Tools"
  },
  {
    name: "AWS",
    category: "Cloud"
  },
  {
    name: "NumPy & Pandas",
    category: "Data Analysis"
  },
  {
    name: "Linux",
    category: "Tools"
  }
];

function Skills() {
  return (
    <section className="skills section" id="skills">

      <div className="section-heading">
        <p>MY TECHNICAL EXPERTISE</p>
        <h2>Skills & Technologies</h2>
        <span>
          Technologies and tools I use while learning
          and building software.
        </span>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h3>{skill.name}</h3>
            <p>{skill.category}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;
