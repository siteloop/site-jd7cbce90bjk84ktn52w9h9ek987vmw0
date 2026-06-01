import { escape } from "./escape";

type GalleryItem = { title: string; caption: string; hue: string };
type Gallery = { heading: string; subheading: string; items: GalleryItem[] };

const HUES = [
  "from-amber-700 via-amber-500 to-yellow-700",
  "from-slate-700 via-blue-900 to-slate-800",
  "from-stone-600 via-red-900 to-stone-700",
  "from-slate-600 via-stone-700 to-slate-800",
  "from-yellow-700 via-amber-600 to-amber-800",
  "from-stone-800 via-slate-800 to-stone-900",
];

function renderCard(item: GalleryItem, index: number): string {
  // Restrict to a known palette so user content can't inject arbitrary classes.
  const hue = HUES.includes(item.hue) ? item.hue : HUES[index % HUES.length];
  return `
    <figure class="group overflow-hidden rounded-sm border border-stone-300/70 bg-amber-50/70 shadow-sm ring-1 ring-amber-900/10 transition hover:-translate-y-1 hover:shadow-xl">
      <div class="flex aspect-[4/3] items-center justify-center bg-gradient-to-br ${hue}">
        <span class="text-4xl text-amber-50 drop-shadow transition group-hover:scale-110">🦅</span>
      </div>
      <figcaption class="p-4 text-left">
        <h3 class="font-semibold text-stone-800">${escape(item.title)}</h3>
        <p class="mt-1 text-sm text-stone-500">${escape(item.caption)}</p>
      </figcaption>
    </figure>
  `;
}

export function renderGallery(gallery: Gallery): string {
  const cards = gallery.items.map(renderCard).join("");
  return `
    <section id="gallery" class="mx-auto max-w-5xl px-6 py-20">
      <div class="text-center">
        <h2 class="text-3xl font-semibold tracking-tight text-stone-800">${escape(gallery.heading)}</h2>
        <p class="mt-3 text-stone-600">${escape(gallery.subheading)}</p>
      </div>
      <div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">${cards}</div>
    </section>
  `;
}
