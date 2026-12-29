import "./Experience.css";
import { FiBriefcase, FiBookOpen, FiCalendar, FiMapPin } from "react-icons/fi";
import timelineData from "./timeline.json";

interface TimelineItem {
  kind: "experience" | "education";
  title: string;
  organization: string;
  period: string;
  location: string;
  badge: string;
  points: string[];
  tech?: string[];
}

const TIMELINE_ITEMS = timelineData as TimelineItem[];

export default function Experience() {
  return (
    <section id="experience" className="experience-section paddings">
      <div className="innerWidth flexColStart experience-container">
        {/* Header */}
        <div className="flexColCenter experience-header">
          <p className="experience-eyebrow">&lt;JOURNEY /&gt;</p>
          <h2 className="primaryText experience-title">Experience</h2>
          <p className="secondaryText experience-subtitle">
            Academic background, hands-on roles, and engineering milestones
            along the way.
          </p>
        </div>

        {/* Timeline */}
        <div className="experience-timeline">
          {TIMELINE_ITEMS.map((item, idx) => (
            <div key={`${item.title}-${idx}`} className="timeline-item">
              {/* Left Marker */}
              <div className="timeline-marker" aria-hidden="true">
                <span
                  className={`timeline-dot ${
                    item.kind === "education" ? "edu" : ""
                  }`}
                />
              </div>

              {/* Card */}
              <div className="flexColStart timeline-card">
                <div className="flexStart timeline-top">
                  <div className="flexColStart timeline-title-wrap">
                    <h3 className="timeline-role">{item.title}</h3>
                    <p className="flexStart timeline-org">
                      {item.kind === "education" ? (
                        <FiBookOpen size={14} aria-hidden="true" />
                      ) : (
                        <FiBriefcase size={14} aria-hidden="true" />
                      )}
                      <span>{item.organization}</span>
                    </p>
                  </div>

                  <span
                    className={`timeline-badge ${
                      item.kind === "education" ? "edu" : ""
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>

                <div className="flexStart timeline-meta">
                  <span className="flexStart timeline-meta-item">
                    <FiCalendar size={13} aria-hidden="true" />
                    <span>{item.period}</span>
                  </span>
                  <span className="flexStart timeline-meta-item">
                    <FiMapPin size={13} aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                </div>

                <ul className="flexColStart timeline-points">
                  {item.points.map((point, pIdx) => (
                    <li key={pIdx} className="secondaryText">
                      {point}
                    </li>
                  ))}
                </ul>

                {item.tech && item.tech.length > 0 && (
                  <div className="flexStart timeline-tech">
                    {item.tech.map((t) => (
                      <span key={t} className="timeline-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
