import { useEffect, useMemo, useState } from "react";
import { profile } from "../data/profile";

interface Day {
  date: string;
  count: number;
  level: number;
}
interface GhEvent {
  type: string;
  created_at: string;
}

const SIZE = 11;
const GAP = 3.5;
const LEVELS = [0, 1, 2, 3, 4];

const localDate = (d: Date) => d.toLocaleDateString("en-CA");
const prettyDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
const plural = (n: number, word: string, suffix = "s") => `${n} ${word}${n === 1 ? "" : suffix}`;

export default function GithubActivity() {
  const [days, setDays] = useState<Day[]>([]);
  const [total, setTotal] = useState(0);
  const [pushes, setPushes] = useState<Record<string, number>>({});
  const [hover, setHover] = useState<Day | null>(null);

  useEffect(() => {
    let active = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`)
      .then((r) => {
        if (!r.ok) throw new Error("request failed");
        return r.json();
      })
      .then((data) => {
        if (!active) return;
        const list: Day[] = data.contributions ?? [];
        setDays(list);
        setTotal(data.total?.lastYear ?? list.reduce((s, d) => s + d.count, 0));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${profile.githubUser}/events/public?per_page=100`)
      .then((r) => {
        if (!r.ok) throw new Error("request failed");
        return r.json();
      })
      .then((events: GhEvent[]) => {
        if (!active) return;
        const map: Record<string, number> = {};
        for (const e of events) {
          if (e.type !== "PushEvent") continue;
          const d = localDate(new Date(e.created_at));
          map[d] = (map[d] ?? 0) + 1;
        }
        setPushes(map);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const weeks = useMemo(() => {
    if (days.length === 0) return [];
    const pad = new Date(days[0].date).getDay();
    const cells: (Day | null)[] = [...Array(pad).fill(null), ...days];
    const out: (Day | null)[][] = [];
    for (let i = 0; i < cells.length; i += 7) out.push(cells.slice(i, i + 7));
    return out;
  }, [days]);

  if (weeks.length === 0) return null;

  const today = localDate(new Date());
  const todayCount = days.find((d) => d.date === today)?.count ?? 0;
  const pushLabel = (date: string) => {
    const n = pushes[date] ?? (date === today ? 0 : undefined);
    return n === undefined ? "" : ` · ${plural(n, "push", "es")}`;
  };
  const info = hover
    ? `${prettyDate(hover.date)}: ${plural(hover.count, "contribution")}${pushLabel(hover.date)}`
    : `Today: ${plural(todayCount, "contribution")}${pushLabel(today)}`;

  const width = weeks.length * (SIZE + GAP);
  const height = 7 * (SIZE + GAP);

  return (
    <section className="github">
      <div className="dashed-card gh-card">
        <svg className="gh-svg" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid meet">
          {weeks.map((week, x) =>
            week.map((d, y) =>
              d ? (
                <rect
                  key={d.date}
                  className={`gh-cell lv${Math.min(4, Math.max(0, d.level))}`}
                  x={x * (SIZE + GAP)}
                  y={y * (SIZE + GAP)}
                  width={SIZE}
                  height={SIZE}
                  rx={2}
                  onMouseEnter={() => setHover(d)}
                  onMouseLeave={() => setHover(null)}
                />
              ) : null
            )
          )}
        </svg>
        <div className="gh-footer">
          <div className="gh-stats">
            <span>This year, I made {total} contributions</span>
            <span className="gh-info">{info}</span>
          </div>
          <span className="gh-legend">
            Less {LEVELS.map((i) => <i key={i} style={{ background: `var(--gh${i})` }} />)} More
          </span>
        </div>
      </div>
    </section>
  );
}