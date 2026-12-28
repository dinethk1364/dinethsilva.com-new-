import React from "react";
import Hero from "./(components)/Hero/Hero";
import Projects from "./(components)/Projects/Projects";
import About from "./(components)/About/About";
import Contact from "./(components)/Contact/Contact";
import Skills from "./(components)/Skills/Skills";

function page() {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default page;
