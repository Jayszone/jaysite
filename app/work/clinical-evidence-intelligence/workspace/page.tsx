import type { Metadata } from "next";
import "@/components/ce/ce.css";
import CeNav from "@/components/ce/Nav";
import Workspace from "@/components/ce/Workspace";
export const metadata: Metadata = { title: "Clinical workspace · Clinical Evidence Intelligence", description: "A scripted, synthetic-data clinical evidence review workspace." };
export default function Page() {
  return (
    <div className="ce"><div className="ce-sheet"><CeNav current="workspace" kind="doc" />
      <div className="ce-pad">
        <p className="ce-lab">Live demo · scripted simulation</p>
        <h1 className="ce-h2" style={{ marginTop: 10 }}>Clinical workspace</h1>
        <p className="ce-p">Six synthetic cases. No real patient data, no model call and no write-back to any system. Do not paste real patient information anywhere on this site.</p>
        <div style={{ marginTop: 24 }}><Workspace /></div>
      </div></div></div>
  );
}
