export default function decorate(block) {
  const list = document.createElement('ul');

  [...block.children].forEach((row) => {
    const card = document.createElement('li');
    card.className = 'everstory-card';
    [...row.children].forEach((cell) => {
      const image = cell.querySelector('picture, img');
      cell.classList.add(image ? 'everstory-card-image' : 'everstory-card-content');
      card.append(cell);
    });
    if (card.childElementCount) list.append(card);
  });

  block.replaceChildren(list);
}
