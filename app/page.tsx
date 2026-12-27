import React from "react";
import Hero from "./(components)/Hero/Hero";
import Projects from "./(components)/Projects/Projects";
import About from "./(components)/About/About";
import Contact from "./(components)/Contact/Contact";

function page() {
  return (
    <div>
      <Hero />
      <Projects />
      <About />
      <Contact />
    </div>
  );
}

export default page;
