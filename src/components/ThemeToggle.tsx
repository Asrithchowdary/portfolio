import { FaMoon, FaSun } from "react-icons/fa";
import type { Theme } from "../hooks/useTheme";

export default function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
  return (
    <button type="button" className="theme-toggle" onClick={onToggle} aria-label={label} title={label}>
      {theme === "dark" ? <FaSun /> : <FaMoon />}
    </button>
  );
}