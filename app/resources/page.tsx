const resources = [
  {
    title: "Halal Freelancing Playbook",
    type: "Guide",
    url: "https://example.com/halal-freelancing"
  },
  {
    title: "No-Code Automation for Side Income",
    type: "Video",
    url: "https://example.com/nocode-income"
  },
  {
    title: "Urdu: AI سے کمائی کیسے شروع کریں",
    type: "Article",
    url: "https://example.com/urdu-ai-income"
  }
];

export default function ResourcesPage() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-4 text-3xl font-bold">AI Resource Library</h1>
      <div className="grid gap-3 sm:grid-cols-2">
        {resources.map((resource) => (
          <a key={resource.title} href={resource.url} className="rounded-xl bg-slate-900 p-4 hover:bg-slate-800">
            <p className="text-sm text-cyan-300">{resource.type}</p>
            <h2 className="font-semibold">{resource.title}</h2>
          </a>
        ))}
      </div>
    </main>
  );
}
