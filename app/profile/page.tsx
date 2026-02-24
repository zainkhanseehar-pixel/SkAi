"use client";

import { useState } from "react";

export default function ProfilePage() {
  const [status, setStatus] = useState("");

  async function handleSubmit(formData: FormData) {
    const payload = {
      skills: String(formData.get("skills") || "").split(",").map((s) => s.trim()),
      budget: Number(formData.get("budget") || 0),
      goals: String(formData.get("goals") || "").split("\n").map((s) => s.trim()),
      timeAvailability: formData.get("timeAvailability"),
      halalMode: formData.get("halalMode") === "on",
      language: formData.get("language")
    };

    const res = await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setStatus(res.ok ? "Profile saved" : "Could not save profile");
  }

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Profile Setup</h1>
      <form
        action={async (formData) => {
          await handleSubmit(formData);
        }}
        className="space-y-4 rounded-xl bg-slate-900 p-6"
      >
        <input name="skills" placeholder="Skills (comma-separated)" className="w-full rounded bg-slate-800 p-2" />
        <input name="budget" type="number" placeholder="Monthly budget" className="w-full rounded bg-slate-800 p-2" />
        <textarea name="goals" placeholder="Goals (one per line)" className="w-full rounded bg-slate-800 p-2" />
        <input name="timeAvailability" placeholder="Time availability (e.g., 2h/day)" className="w-full rounded bg-slate-800 p-2" />
        <select name="language" className="w-full rounded bg-slate-800 p-2">
          <option value="en">English</option>
          <option value="ur">Urdu</option>
        </select>
        <label className="flex items-center gap-2">
          <input name="halalMode" type="checkbox" defaultChecked /> Islamic/Halal mode
        </label>
        <button className="rounded bg-cyan-600 px-4 py-2">Save Profile</button>
        <p className="text-sm text-cyan-300">{status}</p>
      </form>
    </main>
  );
}
