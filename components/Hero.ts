import { escape } from "./escape";

type Hero = {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: { label: string; href: string };
};

export function renderHero(hero: Hero): string {
  return `
    <section class="mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
      <p class="text-sm font-semibold uppercase tracking-widest text-amber-700">${escape(hero.eyebrow)}</p>
      <h1 class="text-gilded mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">${escape(hero.title)}</h1>
      <p class="mx-auto mt-6 max-w-xl text-lg text-stone-600">${escape(hero.subtitle)}</p>
      <a href="${escape(hero.cta.href)}" class="mt-10 inline-block rounded-sm border border-amber-800/40 bg-gradient-to-b from-amber-700 to-amber-900 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-amber-50 shadow-lg shadow-amber-900/30 transition hover:from-amber-600 hover:to-amber-800">${escape(hero.cta.label)}</a>
    </section>
  `;
}
