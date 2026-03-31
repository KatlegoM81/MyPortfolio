const milestones = [
  {
    year: "2019",
    icon: "📚",
    type: "Matric",
    title: "Kwa-dukathole Comprehensive School",
    subtitle: "Foundation",
    description:"Developed discipline, adaptability, and a strong work ethic. Built foundational communication and teamwork skills through academic and social experiences.",
  },
  {
    year: "2021",
    icon: "🎓",
    type: "BA in Psychology",
    title: "University of Johannesburg",
    subtitle: "Human Understanding",
    description:"Developed strong communication, conflict resolution, and critical thinking skills. Learned how to understand user behavior — a valuable skill in building user-focused applications.",
  },

  {
    year: "2024",
    icon: "💻",
    type: "Discovery",
    title: "Self-Taught Programming Journey",
    subtitle: "System Understanding",
    description: "Developed a strong curiosity about how systems and applications work. Started learning programming independently, exploring problem-solving and logical thinking in software development.",
  },

  {
    year: "2025",
    icon: "🚀",
    type: "Professional Growth",
    title: "Sharpening My Focus",
    subtitle: "FNB App Academy & Shaper Full Stack Learnership",
    description: "Gained hands-on experience building real-world applications using HTML, CSS, Javascript, Typescript, Java, Spring Boot, and Angular. Worked on projects like SmartShelf and a personal portfolio. Collaborated in team environments and improved development workflows.",
  },
];

export default function Journey() {
  return (
    <section className="section journey-section" id="journey">
      <div className="section-heading">
        <p className="section-kicker">Path so far</p>
        <h2>My Journey</h2>
        <p>Education and experience that continue to shape me.</p>
      </div>

      <div className="timeline">
        {milestones.map((milestone, index) => (
          <article
            className={`timeline-card ${index % 2 === 0 ? "left" : "right"}`}
            key={milestone.title}
          >
            <div className="timeline-dot" />
            <div className="timeline-content">
              <div className="timeline-meta">
                <span className="timeline-year">{milestone.year}</span>
                <span className="timeline-type">
                  <span aria-hidden="true">{milestone.icon}</span>
                  <span>{milestone.type}</span>
                </span>
              </div>
              <h3>{milestone.title}</h3>
              <h4>{milestone.subtitle}</h4>
              <p>{milestone.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
