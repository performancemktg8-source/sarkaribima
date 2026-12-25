"use client";
import { useEffect, useRef, useState } from "react";

export type Stat = { value: number; suffix?: string; label: string };

export default function StatBand({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((e, o) => {
      e.forEach((x) => { if (x.isIntersecting) { setRun(true); o.disconnect(); } });
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="statbar" ref={ref}>
      <div className="wrap">
        {stats.map((s, i) => (
          <div className="sb" key={i}>
            <div className="n"><Counter target={s.value} run={run} />{s.suffix || ""}</div>
            <div className="l">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Counter({ target, run }: { target: number; run: boolean }) {
  // Start at the real number so server-rendered HTML / no-JS visitors / Google see correct figures;
  // the count-up animation only runs once the band scrolls into view.
  const [v, setV] = useState(target);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setV(0);
    const step = Math.max(1, Math.ceil(target / 60));
    let cur = 0;
    const id = setInterval(() => {
      cur += step;
      if (cur >= target) { cur = target; clearInterval(id); }
      setV(cur);
    }, 20);
    return () => clearInterval(id);
  }, [run, target]);
  return <>{v.toLocaleString("en-IN")}</>;
}
