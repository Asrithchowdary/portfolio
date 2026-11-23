import { FaGithub } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import MoreProjects from "./MoreProjects";
import { projects } from "../data/projects";
import type { CSSProperties } from "react";
import { techColor } from "../data/techColors";

export default function ProjectList({ full = false, limit = 4 }: { full?: boolean; limit?: number }) {
  const shown = full ? projects : projects.slice(0, limit);

  return (
    <section className="projects">
      <SectionTitle>My Projects</SectionTitle>
      {shown.map((p) => (
        <a
          key={p.name}
          href={p.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`dashed-card project-card ${p.banner ? "has-banner" : ""}`}
        >
          {p.banner && (
            <div className="project-banner">
              <img src={p.banner} alt={p.name} loading="lazy" />
            </div>
          )}
          <div className="project-body">
            <div className="project-head">
              <div>
                <div className="project-name">{p.name}</div>
                {p.badge && <span className="project-badge">{p.badge}</span>}
              </div>
              <span className="mini-btn">
                <FaGithub /> GitHub
              </span>
            </div>
            <p className="project-desc">{p.desc}</p>
            <div className="project-tech">
                {p.tech.map((t) => {
                  const c = techColor(t);
                  return (
                    <span
                      key={t}
                      className={c ? "tech-chip" : undefined}
                      style={c ? ({ "--tc": c } as CSSProperties) : undefined}
                    >
                      {t}
                    </span>
                  );
                })}
            </div>
          </div>
        </a>
      ))}
      <MoreProjects mode={full ? "list" : "link"} />
    </section>
  );
}