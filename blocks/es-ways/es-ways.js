export default function decorate(block) {
  const list = document.createElement('ul');

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;

    const card = document.createElement('li');
    card.className = 'es-ways-card';
    cells.forEach((cell) => {
      const image = cell.querySelector('picture, img');
      cell.classList.add(image ? 'es-ways-image' : 'es-ways-copy');
      card.append(cell);
    });
    list.append(card);
  });

  if (list.childElementCount) block.replaceChildren(list);
}
