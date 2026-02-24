"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";
import { Line } from "react-chartjs-2";
import { useEffect, useMemo, useState } from "react";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function DashboardPage() {
  const [income, setIncome] = useState<any[]>([]);
  const [goal, setGoal] = useState("Start a halal freelance career");
  const [analysis, setAnalysis] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/income").then((r) => r.json()).then(setIncome).catch(() => setIncome([]));
  }, []);

  const chartData = useMemo(() => ({
    labels: income.map((i) => new Date(i.date).toLocaleDateString()),
    datasets: [
      {
        label: "Income",
        data: income.map((i) => i.amount),
        borderColor: "#22d3ee",
        backgroundColor: "rgba(34,211,238,.35)"
      }
    ]
  }), [income]);

  async function runAnalysis() {
    const res = await fetch("/api/analyze-goal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        goal,
        skills: ["writing", "marketing"],
        budget: 150,
        timeAvailability: "2h/day",
        halalMode: true,
        language: "en"
      })
    });
    setAnalysis(await res.json());
  }

  async function generateTasks() {
    const res = await fetch("/api/tasks/daily", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        goals: [goal],
        timeAvailability: "2h/day",
        language: "en",
        halalMode: true
      })
    });
    const data = await res.json();
    setTasks(data.tasks || []);
  }

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-6">
      <h1 className="text-3xl font-bold">Income & Action Dashboard</h1>

      <section className="rounded-xl bg-slate-900 p-4">
        <h2 className="mb-3 text-xl font-semibold">Income Tracking</h2>
        <div className="h-72"><Line data={chartData} /></div>
      </section>

      <section className="grid gap-4 rounded-xl bg-slate-900 p-4 md:grid-cols-2">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold">AI Goal Analysis</h2>
          <input className="w-full rounded bg-slate-800 p-2" value={goal} onChange={(e) => setGoal(e.target.value)} />
          <button className="rounded bg-cyan-600 px-3 py-2" onClick={runAnalysis}>Analyze Goal</button>
          {analysis && <pre className="overflow-auto rounded bg-slate-950 p-3 text-xs">{JSON.stringify(analysis, null, 2)}</pre>}
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-semibold">Daily Tasks</h2>
          <button className="rounded bg-indigo-600 px-3 py-2" onClick={generateTasks}>Generate Tasks</button>
          <ul className="space-y-2">
            {tasks.map((task, idx) => (
              <li key={idx} className="rounded bg-slate-800 p-2">
                <p className="font-medium">{task.title}</p>
                <p className="text-xs text-slate-300">{task.minutes} min • {task.reason}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
