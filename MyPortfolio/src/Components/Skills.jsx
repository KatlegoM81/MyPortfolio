export default function Skills() {
  const skills = [
    { name: "Python", level: "Comfortable", icon: "🐍" },
    { name: "Java", level: "Comfortable", icon: "☕" },
    { name: "HTML", level: "Strong", icon: "🌐" },
    { name: "CSS", level: "Good", icon: "🎨" },
    { name: "JavaScript", level: "Comfortable", icon: "✨" },
    { name: "TypeScript", level: "Growing", icon: "🧩" },
    { name: "Django", level: "Growing", icon: "🪴" },
    { name: "Git & Github", level: "Good", icon: "🔧" },
    { name: "SQL", level: "Comfortable", icon: "🗂️" },
    { name: "Springboot", level: "Growing", icon: "🌱" },
  ];

  return (
    <section className="section skills" id="skills">
      <h2>My Toolkit</h2>
      <p>Languages and technologies I work with regularly.</p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-icon" aria-hidden="true">
              {skill.icon}
            </div>
            <h3>{skill.name}</h3>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
