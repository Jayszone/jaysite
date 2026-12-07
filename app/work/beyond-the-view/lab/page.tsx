import type { Metadata } from "next";
import Link from "next/link";
import "@/components/btv/btv.css";
import Lab from "@/components/btv/Lab";
export const metadata: Metadata = { title: "Creative Lab · Beyond the View", description: "An independent product exploration: a creative intelligence studio for YouTube advertising." };
export default function Page() {
  return (
    <div className="btv"><div className="btv-sheet is-dark">
      <nav className="btv-nav" aria-label="Case study"><Link href="/work/beyond-the-view">← Beyond the View</Link><span className="btv-quiet">Independent exploration · not an official Google or YouTube product</span></nav>
      <h1 className="sr-only">Creative Intelligence Lab</h1>
      <div className="btv-full"><Lab /></div>
    </div></div>
  );
}
