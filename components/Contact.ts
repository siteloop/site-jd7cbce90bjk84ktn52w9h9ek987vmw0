import { escape } from "./escape";

type Contact = {
  heading: string;
  body: string;
  email: string;
  emailLabel: string;
};

export function renderContact(contact: Contact): string {
  return `
    <section id="contact" class="mx-auto max-w-3xl px-6 py-20 text-center">
      <h2 class="text-gilded text-3xl font-semibold tracking-tight">${escape(contact.heading)}</h2>
      <p class="mx-auto mt-4 max-w-md text-stone-600">${escape(contact.body)}</p>
      <a href="mailto:${escape(contact.email)}" class="mt-8 inline-block rounded-sm border border-amber-800/40 bg-amber-50/70 px-8 py-3 text-sm font-semibold text-amber-800 transition hover:bg-amber-100/70">${escape(contact.emailLabel)}</a>
    </section>
  `;
}
