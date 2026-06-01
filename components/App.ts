import { renderHeader } from "./Header";
import { renderHero } from "./Hero";
import { renderGallery } from "./Gallery";
import { renderAbout } from "./About";
import { renderContact } from "./Contact";
import { renderFooter } from "./Footer";

type NavItem = { label: string; href: string };

type Content = {
  brand: string;
  nav: NavItem[];
  hero: Parameters<typeof renderHero>[0];
  gallery: Parameters<typeof renderGallery>[0];
  about: Parameters<typeof renderAbout>[0];
  contact: Parameters<typeof renderContact>[0];
  footer: { note: string };
  [key: string]: unknown;
};

export function renderApp(root: HTMLElement, content: Content): void {
  root.innerHTML = `
    ${renderHeader(content.brand, content.nav)}
    <main>
      ${renderHero(content.hero)}
      ${renderGallery(content.gallery)}
      ${renderAbout(content.about)}
      ${renderContact(content.contact)}
    </main>
    ${renderFooter(content.brand, content.footer.note)}
  `;
}
