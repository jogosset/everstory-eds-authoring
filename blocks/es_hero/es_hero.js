export default function decorate(block) {
  const rows = [...block.children];
  const row = rows[0];
  if (!row) return;

  const [copy, image, ...additional] = [...row.children];
  if (!copy) return;

  copy.classList.add('es_hero-copy');
  image?.classList.add('es_hero-image');
  additional.forEach((cell) => copy.append(cell));
  block.replaceChildren(copy, ...(image ? [image] : []));
}
