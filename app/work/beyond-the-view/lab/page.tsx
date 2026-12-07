import type { Metadata } from "next";
import Link from "next/link";
import "@/components/btv/v2.css";
import Studio from "@/components/btv/Studio";
export const metadata: Metadata = { title: "Creative Lab · Beyond the View", description: "An independent product exploration: a creative intelligence studio for YouTube advertising." };
export default function Page() {
  return (
    <div className="g">
      <div className="g-sheet" style={{ background: "var(--k0)", borderColor: "#2f3134" }}>
        <nav className="g-nav" aria-label="Case study" style={{ color: "#bdc1c6" }}><Link href="/work/beyond-the-view">← Beyond the View</Link><span>Independent exploration · not an official Google or YouTube product</span></nav>
        <h1 className="sr-only">Creative Intelligence Lab</h1>
        <Studio />
      </div>
    </div>
  );
}
