import React from "react";
import Hero from "./(components)/Hero/Hero";
import Projects from "./(components)/Projects/Projects";
import About from "./(components)/About/About";
import Contact from "./(components)/Contact/Contact";
import Skills from "./(components)/Skills/Skills";
import Experience from "./(components)/Experience/Experience";
import Footer from "./(components)/Footer/Footer";
import ScrollReveal from "./(components)/ScrollReveal/ScrollReveal";
import Articles from "./(components)/Articles/Articles";

function page() {
  return (
    <div>
      <Hero />
      <ScrollReveal>
        <About />
      </ScrollReveal>
      <ScrollReveal>
        <Skills />
      </ScrollReveal>
      <ScrollReveal>
        <Projects />
      </ScrollReveal>
      <ScrollReveal>
        <Articles />
      </ScrollReveal>
      <ScrollReveal>
        <Experience />
      </ScrollReveal>
      <ScrollReveal>
        <Contact />
      </ScrollReveal>
      <ScrollReveal>
        <Footer />
      </ScrollReveal>
    </div>
  );
}

export default page;
