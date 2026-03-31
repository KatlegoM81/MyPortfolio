export default function Projects() {
  const projectList = [
    {
      title: "Project 1",
      description:
        "A personal website built to present my work, skills, and growth in a clean and modern way.",
      tags: ["React", "CSS", "Responsive UI"],
    },
    {
      title: "Project 2",
      description:
        "A productivity-focused project for organizing tasks, improving workflow, and practicing real app structure.",
      tags: ["JavaScript", "UI Design", "Frontend"],
    },
    {
      title: "Project 3",
      description:
        "A collection of smaller builds that helped me strengthen fundamentals and experiment with new tools.",
      tags: ["Python", "Problem Solving", "Practice"],
    },
  ];

  return (
    <section className="section projects" id="projects">
      <h2>My Projects</h2>
      <p>A selection of work that reflects my skills, curiosity, and progress.</p>

      <div className="project-grid">
        {projectList.map((project) => (
          <div className="card" key={project.title}>
            <div className="image-placeholder">Project Preview</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
