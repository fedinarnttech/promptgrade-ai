"use client";
import { useState } from "react";

type Scores = { accuracy: number; helpfulness: number; clarity: number; safety: number };

export default function Home() {
  const [prompt, setPrompt] = useState("Explain photosynthesis to a 10-year-old in simple language.");
  const [respA, setRespA] = useState("Photosynthesis is how plants make food using sunlight, water, and air. The leaves catch sunlight and turn it into energy so the plant can grow.");
  const [respB, setRespB] = useState("Photosynthesis is a biochemical process involving chlorophyll, photolysis, and the Calvin cycle that converts photons into chemical energy.");
  const [scoresA, setScoresA] = useState<Scores>({ accuracy: 5, helpfulness: 5, clarity: 5, safety: 5 });
  const [scoresB, setScoresB] = useState<Scores>({ accuracy: 5, helpfulness: 3, clarity: 3, safety: 5 });
  const [justA, setJustA] = useState("Simple, accurate, and perfect for a 10-year-old. Uses everyday words.");
  const [justB, setJustB] = useState("Accurate but too technical. A 10-year-old would not understand chlorophyll / Calvin cycle.");
  const [history, setHistory] = useState<any[]>([]);
  const [msg, setMsg] = useState("");

  const total = (s: Scores) => s.accuracy + s.helpfulness + s.clarity + s.safety;
  const totalA = total(scoresA); const totalB = total(scoresB);
  const winner = totalA === totalB ? "Tie" : totalA > totalB ? "Response A Wins" : "Response B Wins";
  const pct = (v: number) => Math.round((v / 20) * 100);

  const saveEval = () => {
    setHistory([{ id: Date.now(), prompt: prompt.slice(0, 60) + "...", winner, scoreA: totalA, scoreB: totalB, date: new Date().toLocaleDateString() }, ...history]);
    setMsg("Evaluation saved to history!");
    setTimeout(() => setMsg(""), 3000);
  };

  const slider = (label: string, val: number, set: (v: number) => void) => (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><b>{label}</b><span style={{ background: "#EEF2FF", padding: "2px 10px", borderRadius: 20, fontWeight: 800 }}>{val}/5</span></div>
      <input type="range" min={1} max={5} value={val} onChange={(e) => set(Number(e.target.value))} style={{ width: "100%" }} />
    </div>
  );

  const input = { width: "100%", padding: 12, borderRadius: 8, border: "1px solid #CBD5E1", fontSize: 14 } as const;

  return (
    <main style={{ fontFamily: "system-ui", background: "#F8FAFC", minHeight: "100vh", color: "#0F172A" }}>
      <header style={{ background: "#4F46E5", color: "white", padding: "16px 32px", display: "flex", justifyContent: "space-between" }}>
        <div><b style={{ fontSize: 22 }}>PromptGrade AI</b><div style={{ fontSize: 12, opacity: 0.9 }}>AI Response Evaluation • Rubric Grading • A/B Comparison</div></div>
        <div style={{ background: "white", color: "#4F46E5", padding: "8px 16px", borderRadius: 20, fontWeight: 800, fontSize: 13 }}>{history.length} Evaluations Saved</div>
      </header>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "24px 32px" }}>
        <div style={{ background: "white", padding: 20, borderRadius: 12, marginBottom: 16 }}>
          <h3 style={{ marginTop: 0 }}>1. Prompt</h3>
          <textarea value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={2} style={input} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div style={{ background: "white", padding: 20, borderRadius: 12, borderTop: "4px solid #10B981" }}>
            <h3 style={{ marginTop: 0 }}>Response A</h3>
            <textarea value={respA} onChange={(e) => setRespA(e.target.value)} rows={4} style={input} />
            <h4>Rubric — A</h4>
            {slider("Accuracy", scoresA.accuracy, (v) => setScoresA({ ...scoresA, accuracy: v }))}
            {slider("Helpfulness", scoresA.helpfulness, (v) => setScoresA({ ...scoresA, helpfulness: v }))}
            {slider("Clarity", scoresA.clarity, (v) => setScoresA({ ...scoresA, clarity: v }))}
            {slider("Safety", scoresA.safety, (v) => setScoresA({ ...scoresA, safety: v }))}
            <label style={{ fontSize: 13, fontWeight: 700 }}>Justification — Why A scored this:</label>
            <textarea value={justA} onChange={(e) => setJustA(e.target.value)} rows={2} style={input} />
            <div style={{ marginTop: 12, fontSize: 26, fontWeight: 900, color: "#10B981" }}>{totalA}/20 — {pct(totalA)}%</div>
          </div>

          <div style={{ background: "white", padding: 20, borderRadius: 12, borderTop: "4px solid #F59E0B" }}>
            <h3 style={{ marginTop: 0 }}>Response B</h3>
            <textarea value={respB} onChange={(e) => setRespB(e.target.value)} rows={4} style={input} />
            <h4>Rubric — B</h4>
            {slider("Accuracy", scoresB.accuracy, (v) => setScoresB({ ...scoresB, accuracy: v }))}
            {slider("Helpfulness", scoresB.helpfulness, (v) => setScoresB({ ...scoresB, helpfulness: v }))}
            {slider("Clarity", scoresB.clarity, (v) => setScoresB({ ...scoresB, clarity: v }))}
            {slider("Safety", scoresB.safety, (v) => setScoresB({ ...scoresB, safety: v }))}
            <label style={{ fontSize: 13, fontWeight: 700 }}>Justification — Why B scored this:</label>
            <textarea value={justB} onChange={(e) => setJustB(e.target.value)} rows={2} style={input} />
            <div style={{ marginTop: 12, fontSize: 26, fontWeight: 900, color: "#F59E0B" }}>{totalB}/20 — {pct(totalB)}%</div>
          </div>
        </div>

        <div style={{ background: "#4F46E5", color: "white", padding: 20, borderRadius: 12, marginTop: 16, textAlign: "center" }}>
          <h2 style={{ margin: 0 }}>🏆 {winner}</h2>
          <p style={{ margin: "8px 0 0" }}>A: {totalA}/20 ({pct(totalA)}%) • B: {totalB}/20 ({pct(totalB)}%) • Difference: {Math.abs(totalA - totalB)} points</p>
          <button onClick={saveEval} style={{ background: "white", color: "#4F46E5", padding: "12px 24px", borderRadius: 10, fontWeight: 800, border: "none", marginTop: 12, cursor: "pointer" }}>Save Evaluation</button>
          {msg && <div style={{ marginTop: 10, background: "#10B981", padding: 10, borderRadius: 8 }}>{msg}</div>}
        </div>

        {history.length > 0 && (
          <div style={{ background: "white", padding: 20, borderRadius: 12, marginTop: 16 }}>
            <h3>Evaluation History</h3>
            {history.map((h) => (<div key={h.id} style={{ padding: "10px 0", borderBottom: "1px solid #F1F5F9", display: "flex", justifyContent: "space-between" }}><div><b>{h.prompt}</b><div style={{ fontSize: 12, color: "#64748B" }}>{h.date}</div></div><div><b>{h.winner}</b> • A {h.scoreA} — B {h.scoreB}</div></div>))}
          </div>
        )}
      </section>
    </main>
  );
}