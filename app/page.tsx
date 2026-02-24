"use client";

import { FormEvent, useState } from "react";
import { signIn } from "next-auth/react";
import { Header } from "./components/Header";

export default function HomePage() {
  const [locale, setLocale] = useState<"en" | "ur">("en");
  const [halalMode, setHalalMode] = useState(true);

  const copy = {
    en: {
      title: "Build your halal income journey with AI",
      subtitle: "Log in to personalize goals, tasks, and growth plans.",
      email: "Email",
      password: "Password",
      login: "Sign in"
    },
    ur: {
      title: "AI کے ساتھ اپنی حلال آمدنی کا سفر بنائیں",
      subtitle: "اہداف، کام اور ترقی کے منصوبوں کو ذاتی بنانے کے لیے لاگ ان کریں۔",
      email: "ای میل",
      password: "پاس ورڈ",
      login: "سائن ان"
    }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      callbackUrl: "/dashboard"
    });
  }

  return (
    <main className="min-h-screen">
      <Header
        locale={locale}
        halalMode={halalMode}
        onToggleLocale={() => setLocale(locale === "en" ? "ur" : "en")}
        onToggleHalal={() => setHalalMode(!halalMode)}
      />
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-2">
        <div>
          <h2 className="text-4xl font-bold">{copy[locale].title}</h2>
          <p className="mt-4 text-slate-300">{copy[locale].subtitle}</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-3 rounded-xl bg-slate-900 p-6">
          <label className="block text-sm">{copy[locale].email}</label>
          <input name="email" className="w-full rounded bg-slate-800 p-2" type="email" required />
          <label className="block text-sm">{copy[locale].password}</label>
          <input name="password" className="w-full rounded bg-slate-800 p-2" type="password" required />
          <button className="w-full rounded bg-cyan-600 p-2 font-semibold">{copy[locale].login}</button>
          <button
            type="button"
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="w-full rounded border border-slate-700 p-2"
          >
            Continue with Google
          </button>
        </form>
      </section>
    </main>
  );
}
