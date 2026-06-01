import { escape } from "./escape";

type About = { heading: string; body: string[] };

export function renderAbout(about: About): string {
  const paragraphs = about.body
    .map((p) => `<p class="mt-4 leading-relaxed text-neutral-600">${escape(p)}</p>`)
    .join("");

  return `
    <section id="about" class="mx-auto max-w-3xl px-6 py-20">
      <div class="rounded-3xl bg-white/70 p-8 shadow-sm ring-1 ring-white/60 sm:p-12">
        <h2 class="text-3xl font-semibold tracking-tight text-neutral-800">${escape(about.heading)}</h2>
        ${paragraphs}
      </div>
    </section>
  `;
}
