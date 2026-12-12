import React from "react";
import {
  Navbar,
  Hero,
  About,
  Skills,
  Experience,
  Projects,
  Education,
  Footer,
} from "./components";

const App = () => {
  return (
    <div className="min-h-screen bg-white text-dark selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
      </main>
      <Footer />
    </div>
  );
};

export default App;
