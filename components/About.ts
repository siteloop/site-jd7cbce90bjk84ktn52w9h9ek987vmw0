import { escape } from "./escape";

type About = { heading: string; body: string[] };

export function renderAbout(about: About): string {
  const paragraphs = about.body
    .map((p) => `<p class="mt-4 leading-relaxed text-stone-600">${escape(p)}</p>`)
    .join("");

  return `
    <section id="about" class="mx-auto max-w-3xl px-6 py-20">
      <div class="rounded-sm border border-stone-300/70 bg-amber-50/70 p-8 shadow-sm ring-1 ring-amber-900/10 sm:p-12">
        <h2 class="text-3xl font-semibold tracking-tight text-stone-800">${escape(about.heading)}</h2>
        ${paragraphs}
      </div>
    </section>
  `;
}
