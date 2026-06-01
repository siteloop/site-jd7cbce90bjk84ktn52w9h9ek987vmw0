import { escape } from "./escape";

type NavItem = { label: string; href: string };

export function renderHeader(brand: string, nav: NavItem[]): string {
  const links = nav
    .map(
      (item) =>
        `<a href="${escape(item.href)}" class="text-neutral-700 transition hover:text-fuchsia-600">${escape(item.label)}</a>`
    )
    .join("");

  return `
    <header class="sticky top-0 z-10 border-b border-white/40 bg-white/60 backdrop-blur">
      <div class="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#" class="text-rainbow text-2xl font-semibold tracking-tight">${escape(brand)} 🦜</a>
        <nav class="flex gap-6 text-sm font-medium">${links}</nav>
      </div>
    </header>
  `;
}
