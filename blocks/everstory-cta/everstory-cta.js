export default function decorate(block) {
  const cells = [...block.children].flatMap((row) => [...row.children]);
  const [copy, ...actionCells] = cells;
  if (!copy) return;

  if (copy) copy.classList.add('everstory-cta-copy');

  const content = document.createElement('div');
  content.className = 'everstory-cta-content';
  content.append(copy);

  const mediaCells = actionCells.filter((cell) => cell.querySelector('picture, img'));
  if (mediaCells.length) {
    content.classList.add('everstory-cta-has-media');
    const media = document.createElement('div');
    media.className = 'everstory-cta-media';
    mediaCells.forEach((cell) => media.append(cell));
    content.append(media);
  }

  const links = actionCells.filter((cell) => !mediaCells.includes(cell));
  if (links.length) {
    const action = document.createElement('div');
    action.className = 'everstory-cta-action';
    links.forEach((cell) => action.append(cell));
    content.append(action);
  }

  block.replaceChildren(content);
}
