export default function decorate(block) {
  const cells = [...block.children].flatMap((row) => [...row.children]);
  const [copy, ...asideCells] = cells;
  if (!copy) return;

  const content = document.createElement('div');
  content.className = 'everstory-feature-content';
  copy.classList.add('everstory-feature-copy');
  content.append(copy);

  if (asideCells.length) {
    const aside = document.createElement('div');
    aside.className = 'everstory-feature-aside';
    asideCells.forEach((cell) => aside.append(cell));
    if (aside.querySelector('picture, img')) {
      aside.classList.add('everstory-feature-aside--image');
    }
    content.append(aside);
  }

  block.replaceChildren(content);
}
