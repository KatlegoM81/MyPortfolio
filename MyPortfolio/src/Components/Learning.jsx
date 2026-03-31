const focusAreas = [
  { name: "Angular", level: 60 },
  { name: "Docker", level: 10},
  { name: "Java", level: 60 },
  {name: "React", level: 20},
  { name: "Springboot", level: 50},

];

export default function Learning() {
  return (
    <section className="section learning-section" id="learning">
      <div className="feature-panel">
        <div className="panel-heading">
          <span className="panel-dot" />
          <h2>Currently Learning</h2>
        </div>
        <p>
          I believe in continuous growth. Here&apos;s what I&apos;m actively
          building confidence in right now.
        </p>

        <div className="progress-list">
          {focusAreas.map((area) => (
            <div className="progress-item" key={area.name}>
              <div className="progress-label">
                <span>{area.name}</span>
                <span>{area.level}%</span>
              </div>
              <div className="progress-track">
                <span
                  className="progress-fill"
                  style={{ width: `${area.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
