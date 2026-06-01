import { escape } from "./escape";

type NavItem = { label: string; href: string };

export function renderHeader(brand: string, nav: NavItem[]): string {
  const links = nav
    .map(
      (item) =>
        `<a href="${escape(item.href)}" class="text-stone-700 transition hover:text-amber-700">${escape(item.label)}</a>`
    )
    .join("");

  return `
    <header class="sticky top-0 z-10 border-b border-stone-300/60 bg-amber-50/70 backdrop-blur">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#" class="text-gilded text-2xl font-semibold tracking-tight">${escape(brand)} 🪶</a>
        <nav class="flex gap-6 text-sm font-medium">${links}</nav>
      </div>
    </header>
  `;
}
