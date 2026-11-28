import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import GithubActivity from "../components/GithubActivity";
import ProjectList from "../components/ProjectList";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <div className="page">
        <Hero />
        <Skills />
        <Experience />
        <GithubActivity />
        <ProjectList />
      </div>
      <Footer />
    </>
  );
}