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
      <p class="text-sm font-semibold uppercase tracking-widest text-fuchsia-600">${escape(hero.eyebrow)}</p>
      <h1 class="text-rainbow mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">${escape(hero.title)}</h1>
      <p class="mx-auto mt-6 max-w-xl text-lg text-neutral-600">${escape(hero.subtitle)}</p>
      <a href="${escape(hero.cta.href)}" class="mt-10 inline-block rounded-full bg-gradient-to-r from-fuchsia-500 via-violet-500 to-sky-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/30 transition hover:scale-105">${escape(hero.cta.label)}</a>
    </section>
  `;
}
