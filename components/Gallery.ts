import { escape } from "./escape";

type GalleryItem = { title: string; caption: string; hue: string };
type Gallery = { heading: string; subheading: string; items: GalleryItem[] };

const HUES = [
  "from-rose-300 via-amber-200 to-emerald-300",
  "from-sky-300 via-indigo-300 to-fuchsia-300",
  "from-orange-200 via-rose-200 to-violet-300",
  "from-amber-200 via-pink-300 to-sky-300",
  "from-yellow-200 via-lime-300 to-cyan-300",
  "from-violet-300 via-fuchsia-300 to-rose-300",
];

function renderCard(item: GalleryItem, index: number): string {
  // Restrict to a known palette so user content can't inject arbitrary classes.
  const hue = HUES.includes(item.hue) ? item.hue : HUES[index % HUES.length];
  return `
    <figure class="group overflow-hidden rounded-2xl bg-white/70 shadow-sm ring-1 ring-white/60 transition hover:-translate-y-1 hover:shadow-xl">
      <div class="flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${hue}">
        <span class="text-4xl drop-shadow transition group-hover:scale-110">🐦</span>
      </div>
      <figcaption class="p-4 text-left">
        <h3 class="font-semibold text-neutral-800">${escape(item.title)}</h3>
        <p class="mt-1 text-sm text-neutral-500">${escape(item.caption)}</p>
      </figcaption>
    </figure>
  `;
}

export function renderGallery(gallery: Gallery): string {
  const cards = gallery.items.map(renderCard).join("");
  return `
    <section id="gallery" class="mx-auto max-w-5xl px-6 py-20">
      <div class="text-center">
        <h2 class="text-3xl font-semibold tracking-tight text-neutral-800">${escape(gallery.heading)}</h2>
        <p class="mt-3 text-neutral-600">${escape(gallery.subheading)}</p>
      </div>
      <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">${cards}</div>
    </section>
  `;
}
