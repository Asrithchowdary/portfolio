import { useEffect } from "react";
import ProjectList from "../components/ProjectList";

export default function Projects() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page">
      <ProjectList full />
    </div>
  );
}