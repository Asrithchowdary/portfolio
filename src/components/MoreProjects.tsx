import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRight, FaStar } from "react-icons/fa";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import {langColors} from "../data/techColors";

interface Repo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
  archived: boolean;
}

type Status = "loading" | "done" | "error";

function RepoList() {
  const [status, setStatus] = useState<Status>("loading");
  const [repos, setRepos] = useState<Repo[]>([]);
  const allRepos = `${profile.github}?tab=repositories`;

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=100`)
      .then((r) => {
        if (!r.ok) throw new Error("request failed");
        return r.json();
      })
      .then((data: Repo[]) => {
        if (!active) return;
        setRepos(data.filter((r) => !r.fork && !r.archived));
        setStatus("done");
      })
      .catch(() => {
        if (active) setStatus("error");
      });
    return () => {
      active = false;
    };
  }, []);

  const featured = new Set(projects.map((p) => p.github.toLowerCase()));
  const more = repos.filter(
    (r) => !featured.has(r.html_url.toLowerCase()) && r.name.toLowerCase() !== "portfolio"
  );

  return (
    <div className="more-projects">
      <h3 className="more-heading">More from my GitHub</h3>
      <div className="more-list">
        {status === "loading" && <p className="more-note">Loading repositories…</p>}
        {status === "error" && (
          <p className="more-note">
            Couldn't load repositories right now.{" "}
            <a href={allRepos} target="_blank" rel="noopener noreferrer">View them on GitHub</a>.
          </p>
        )}
        {status === "done" && more.length === 0 && (
          <p className="more-note">No other public repositories yet.</p>
        )}
        {more.map((r) => (
          <a
            key={r.id}
            href={r.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="dashed-card repo-card"
          >
            <div className="repo-name">{r.name}</div>
            <p className="repo-desc">{r.description ?? "No description yet."}</p>
            <div className="repo-meta">
              {r.language && (
                <span>
                  <i className="lang-dot" style={{ background: langColors[r.language] ?? "#888" }} />
                  {r.language}
                </span>
              )}
              {r.stargazers_count > 0 && (
                <span><FaStar size={10} /> {r.stargazers_count}</span>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export default function MoreProjects({ mode }: { mode: "link" | "list" }) {
  if (mode === "link") {
    return (
      <div className="more-projects">
        <div className="more-actions">
          <Link to="/projects" className="view-all-btn">
            More Projects <FaArrowRight size={11} />
          </Link>
        </div>
      </div>
    );
  }
  return <RepoList />;
}