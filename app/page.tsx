import React from "react";
import Hero from "./(components)/Hero/Hero";
import Projects from "./(components)/Projects/Projects";
import About from "./(components)/About/About";
import Contact from "./(components)/Contact/Contact";
import Skills from "./(components)/Skills/Skills";
import Experience from "./(components)/Experience/Experience";
import Footer from "./(components)/Footer/Footer";

function page() {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Contact />

      <Footer />
    </div>
  );
}

export default page;
