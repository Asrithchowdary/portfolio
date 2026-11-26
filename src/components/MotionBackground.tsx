import { useEffect } from "react";

let injected = false;

export default function MotionBackground() {
  useEffect(() => {
    if (injected) return;
    injected = true;
    const s = document.createElement("script");
    s.src = "/orbit-ascii/bg.js";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return <canvas data-bg data-cell="14" className="motion-bg" aria-hidden="true" />;
}