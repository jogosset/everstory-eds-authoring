export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  const [plan, location, ...additional] = [...row.children];
  if (!plan) return;

  plan.classList.add('es_planning-plan');
  location?.classList.add('es_planning-location');
  additional.forEach((cell) => (location || plan).append(cell));
  block.replaceChildren(plan, ...(location ? [location] : []));
}
