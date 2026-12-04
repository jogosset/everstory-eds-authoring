export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  row.classList.add('es_newsletter-content');
  const [copy, email, action, note] = [...row.children];
  copy?.classList.add('es_newsletter-copy');
  email?.classList.add('es_newsletter-email');
  action?.classList.add('es_newsletter-action');
  note?.classList.add('es_newsletter-note');
}
