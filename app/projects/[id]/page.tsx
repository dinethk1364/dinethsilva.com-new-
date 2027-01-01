import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  FiArrowLeft,
  FiGithub,
  FiExternalLink,
  FiImage,
  FiCheckCircle,
} from "react-icons/fi";
import type { ProjectItem } from "../../(components)/Projects/Projects";
import Footer from "../../(components)/Footer/Footer";
import projectsData from "../../data/projects.json";
import "./ProjectDetails.css";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return (projectsData as ProjectItem[]).map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = (projectsData as ProjectItem[]).find((p) => p.id === id);

  if (!project) {
    return {
      title: "404 - Page Not Found",
      description: "The project you are looking for does not exist.",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "website",
      url: `/projects/${project.id}/`,
      ...(project.image
        ? { images: [{ url: project.image, alt: project.title }] }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      ...(project.image ? { images: [project.image] } : {}),
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = (projectsData as ProjectItem[]).find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <main className="project-detail-page">
        <div className="innerWidth project-detail-container">
          <Link href="/projects" className="project-detail-back">
            <FiArrowLeft size={15} />
            <span>Back to Projects</span>
          </Link>

          <article className="project-detail-card">
            <div className="project-detail-media">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 900px) 100vw, 900px"
                  loading="eager"
                  className="project-detail-image"
                />
              ) : (
                <div className="project-detail-placeholder" aria-hidden="true">
                  <FiImage size={36} />
                  <span>Preview coming soon</span>
                </div>
              )}
            </div>

            <div className="project-detail-header">
              <div className="project-detail-title-wrap">
                <span className="project-detail-eyebrow">
                  &lt;project /&gt;
                </span>
                <h1 className="primaryText project-detail-title">
                  {project.title}
                </h1>
              </div>

              <div className="project-detail-actions">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-detail-btn"
                  >
                    <FiGithub size={16} />
                    <span>Source Code</span>
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="project-detail-btn primary"
                  >
                    <FiExternalLink size={16} />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </div>

            <div className="project-detail-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-detail-tag">
                  {tag}
                </span>
              ))}
            </div>

            <section className="project-detail-section">
              <h2 className="project-detail-section-title">Overview</h2>
              <p className="secondaryText project-detail-desc">
                {project.longDescription || project.description}
              </p>
            </section>

            {project.features && project.features.length > 0 && (
              <section className="project-detail-section">
                <h2 className="project-detail-section-title">Key Features</h2>
                <ul className="project-detail-features">
                  {project.features.map((feature) => (
                    <li key={feature} className="project-detail-feature-item">
                      <FiCheckCircle size={16} className="feature-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
