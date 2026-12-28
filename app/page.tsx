import React from "react";
import Hero from "./(components)/Hero/Hero";
import Projects from "./(components)/Projects/Projects";
import About from "./(components)/About/About";
import Contact from "./(components)/Contact/Contact";
import Skills from "./(components)/Skills/Skills";
import Experience from "./(components)/Experience/Experience";

function page() {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Contact />
    </div>
  );
}

export default page;
