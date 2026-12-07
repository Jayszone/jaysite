"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const CH = [["tension", "Tension"], ["observations", "Observations"], ["problem", "Problem"], ["impact", "Impact"], ["proposal", "Proposal"], ["product", "Product"], ["implementation", "Implementation"]] as const;
export default function ChapterNav() {
  const [on, setOn] = useState<string>("tension");
  useEffect(() => {
    const els = CH.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => { const v = es.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]; if (v) setOn(v.target.id); }, { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.1, 0.5] });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <nav className="g-chnav" aria-label="Chapters">
      <Link href="/" className="back">← Work</Link>
      <ol>{CH.map(([id, l], i) => <li key={id}><a href={`#${id}`} aria-current={on === id ? "true" : undefined}><i>0{i + 1}</i><span>{l}</span></a></li>)}</ol>
      <Link href="/work/beyond-the-view/lab" className="g-chlab">Open full lab →</Link>
    </nav>
  );
}
