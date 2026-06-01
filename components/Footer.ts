import { escape } from "./escape";

export function renderFooter(brand: string, note: string): string {
  const year = new Date().getFullYear();
  return `
    <footer class="border-t border-white/40 bg-white/40 py-10 text-center">
      <p class="text-rainbow text-lg font-semibold">${escape(brand)} 🦄</p>
      <p class="mt-2 text-sm text-neutral-500">${escape(note)}</p>
      <p class="mt-1 text-xs text-neutral-400">© ${year} ${escape(brand)}. All rights reserved.</p>
    </footer>
  `;
}
