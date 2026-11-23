import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import MotionBackground from "./components/MotionBackground";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { useClickSound } from "./hooks/useClickSound";
import { useTheme } from "./hooks/useTheme";

const Projects = lazy(() => import("./pages/Projects"));
const Resume = lazy(() => import("./pages/Resume"));

export default function App() {
  useClickSound();
  const { theme, toggle } = useTheme();
  return (
    <BrowserRouter>
      <MotionBackground visible={theme === "dark"} />
      <Navbar />
      <ThemeToggle theme={theme} onToggle={toggle} />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
      <Footer />
    </BrowserRouter>
  );
}