import { useEffect, useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaCode } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { profile } from "../data/profile";

function useClock(timeZone: string) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  return time;
}

function renderBio(line: string) {
  return line.split("**").map((part, i) =>
    i % 2 ? <span key={i} className="hl">{part}</span> : part
  );
}

export default function Hero() {
  const time = useClock(profile.timeZone);

  return (
    <section className="hero">
      <div className="hero-top">
        <img src="/avatar.png" alt={profile.name} className="avatar" />

        <div className="hero-info">
          <h1 className="hero-name">{profile.name}</h1>
          <div className="hero-handle">{profile.handle}</div>
          <div className="hero-role">{profile.role}</div>
          <div className="hero-meta">
            <FaMapMarkerAlt /> {profile.location}
            <span className="dot">•</span>
            <span>{time}</span>
          </div>
        </div>
      </div>

      <ul className="bio">
        {profile.bio.map((line, i) => (
          <li key={i}>
            <span className="bio-marker" />
            <span>{renderBio(line)}</span>
          </li>
        ))}
      </ul>

      <div className="hero-divider" />

      <div className="social-cards">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="dashed-card social-card" data-brand="github">
          <FaGithub size={26} />
          <div className="social-text">
            <b>GitHub</b>
            <small>{profile.githubUser}</small>
          </div>
          <span className="pill-btn">Follow</span>
        </a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="dashed-card social-card" data-brand="linkedin">
          <FaLinkedin size={26} color="#0a66c2" />
          <div className="social-text">
            <b>{profile.name}</b>
            <small>{profile.role}</small>
          </div>
          <span className="pill-btn blue">Connect</span>
        </a>
      </div>

      <div className="contact-row">
        <a href={profile.emailLink} target="_blank" rel="noopener noreferrer" className="mini-btn" data-brand="email">
          <FaEnvelope /> Email Me
        </a>
        <span>|</span>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="mini-btn" data-brand="github" data-tip="GitHub" aria-label="GitHub"><FaGithub /></a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="mini-btn" data-brand="linkedin" data-tip="LinkedIn" aria-label="LinkedIn"><FaLinkedin /></a>
        <a href={profile.leetcode} target="_blank" rel="noopener noreferrer" className="mini-btn" data-brand="leetcode" data-tip="LeetCode" aria-label="LeetCode"><SiLeetcode /></a>
        <a href={profile.neetcode} target="_blank" rel="noopener noreferrer" className="mini-btn" data-brand="neetcode" data-tip="NeetCode" aria-label="NeetCode"><FaCode /></a>
      </div>
    </section>
  );
}