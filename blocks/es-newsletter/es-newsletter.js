export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  row.classList.add('es-newsletter-content');
  const [copy, email, action, note] = [...row.children];
  copy?.classList.add('es-newsletter-copy');
  email?.classList.add('es-newsletter-email');
  action?.classList.add('es-newsletter-action');
  note?.classList.add('es-newsletter-note');
}
