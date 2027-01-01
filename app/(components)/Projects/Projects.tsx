import Link from "next/link";
import Image from "next/image";
import {
  FiGithub,
  FiExternalLink,
  FiArrowRight,
  FiImage,
} from "react-icons/fi";
import ScrollReveal from "../ScrollReveal/ScrollReveal";
import projectsData from "../../data/projects.json";
import "./Projects.css";

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  features?: string[];
  image?: string;
  tags: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
}

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="project-card">
      <div className="project-media">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 820px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="project-image"
          />
        ) : (
          <div className="project-image-placeholder" aria-hidden="true">
            <FiImage size={28} />
            <span>Preview coming soon</span>
          </div>
        )}
      </div>

      <div className="project-card-top">
        <h3 className="project-title">{project.title}</h3>
        <div className="project-links">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub`}
              className="project-icon-link"
            >
              <FiGithub size={16} />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} Live Demo`}
              className="project-icon-link"
            >
              <FiExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      <p className="project-desc secondaryText">{project.description}</p>

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="project-tag">
            {tag}
          </span>
        ))}
      </div>
      <div className="project-card-footer">
        <Link href={`/projects/${project.id}`} className="project-view-more">
          <span>View More</span>
          <FiArrowRight size={14} />
        </Link>
      </div>
    </article>
  );
}

export default function Projects() {
  const featuredProjects = (projectsData as ProjectItem[])
    .filter((p) => p.featured)
    .slice(0, 3);

  return (
    <section id="projects" className="projects-section paddings">
      <div className="innerWidth projects-container">
        <ScrollReveal>
          <div className="projects-header">
            <span className="projects-eyebrow">&lt;PROJECTS /&gt;</span>
            <h2 className="primaryText projects-heading">Featured Projects</h2>
            <p className="secondaryText projects-subheading">
              A selection of things I&apos;ve built while exploring full-stack
              web development, systems, and tooling.
            </p>
          </div>
        </ScrollReveal>

        <div className="projects-grid">
          {featuredProjects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 80}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={180}>
          <div className="projects-more">
            <Link href="/projects" className="projects-more-btn">
              <span>View More Projects</span>
              <FiArrowRight size={16} />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
