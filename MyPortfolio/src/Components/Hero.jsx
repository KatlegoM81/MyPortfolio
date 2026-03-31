import { useEffect, useState } from "react";

export default function Hero() {
  const roles = [
    "Software Developer",
    "Problem Solver",
    "Quick Learner",
    "Code Enthusiast",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [roles.length]);
  return (
    <section className="hero" id="top">
      <p className="badge">
        <span aria-hidden="true">✨</span>
        <span>Open to opportunities</span>
      </p>
      <h1>
        Hi, I'm <span>Katlego</span>
      </h1>
      <h3 className="animated-text">{roles[index]}</h3>

      <div className="hero-photo-frame">
        <div className="hero-photo-placeholder">
          <span>Add Your Photo</span>
        </div>
      </div>

      <p className="description">
        I build clean, functional software with a passion for learning and building. Currently exploring the world of full-stack development.
      </p>

      <div className="buttons">
        <a className="primary" href="#projects">
          View My Work
        </a>
        <a className="secondary" href="#contact">
          Get In Touch
        </a>
      </div>
    </section>
  );
}
