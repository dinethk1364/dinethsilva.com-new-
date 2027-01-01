import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import { ProjectCard, ProjectItem } from "../(components)/Projects/Projects";
import ScrollReveal from "../(components)/ScrollReveal/ScrollReveal";
import projectsData from "../data/projects.json";
import "./projectsPage.css";
import Footer from "../(components)/Footer/Footer";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore my full-stack web development, systems, and tooling projects.",
};

export default function ProjectsPage() {
  const allProjects = projectsData as ProjectItem[];

  return (
    <>
      <main className="projects-page paddings">
        <div className="innerWidth flexColCenter projects-page-container">
          <ScrollReveal>
            <div className="flexColCenter projects-page-header">
              <Link
                href="/#projects"
                className="flexStart magnetic projects-back-link"
              >
                <FiArrowLeft size={15} />
                <span>Back to Home</span>
              </Link>
              <h1 className="primaryText projects-page-heading">
                All Projects
              </h1>
              <p className="secondaryText projects-page-subheading">
                Everything I&apos;ve built, experimented with, or shipped so
                far.
              </p>
            </div>
          </ScrollReveal>

          <div className="projects-page-grid">
            {allProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 60}>
                <ProjectCard project={project} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
