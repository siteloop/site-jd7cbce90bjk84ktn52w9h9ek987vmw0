import { escape } from "./escape";

export function renderFooter(brand: string, note: string): string {
  const year = new Date().getFullYear();
  return `
    <footer class="border-t border-stone-300/60 bg-amber-50/50 py-10 text-center">
      <p class="text-gilded text-lg font-semibold">${escape(brand)} ⚜️</p>
      <p class="mt-2 text-sm text-stone-500">${escape(note)}</p>
      <p class="mt-1 text-xs text-stone-400">© ${year} ${escape(brand)}. All rights reserved.</p>
    </footer>
  `;
}
