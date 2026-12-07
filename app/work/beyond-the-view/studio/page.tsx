import type { Metadata } from "next";
import Link from "next/link";
import "@/components/btv/v2.css";
import Studio from "@/components/btv/Studio";
export const metadata: Metadata = { title: "AdTube Studio · Beyond the View", description: "An independent product concept: an AI-powered creative intelligence studio for YouTube advertisers." };
export default function Page() {
  return (
    <div className="g">
      <div className="g-sheet">
        <nav className="g-nav" aria-label="Case study"><Link href="/work/beyond-the-view">← Beyond the View</Link><span>Independent concept · not an official Google or YouTube product</span></nav>
        <h1 className="sr-only">AdTube Studio</h1>
        <Studio />
      </div>
    </div>
  );
}
