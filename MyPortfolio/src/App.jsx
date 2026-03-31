import React from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Projects from "./Components/Projects";
import Skills from "./Components/Skills";
import Journey from "./Components/Journey";
import Learning from "./Components/Learning";
import About from "./Components/About";
import Contact from "./Components/Contact";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Projects />
      <Skills />
      <Journey />
      <Learning />
      <About />
      <Contact />
    </div>
  );
}
