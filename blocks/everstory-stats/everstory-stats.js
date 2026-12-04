export default function decorate(block) {
  const list = document.createElement('ul');

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;

    const item = document.createElement('li');
    const imageCell = cells.find((cell) => cell.querySelector('picture, img'));
    if (imageCell) {
      imageCell.classList.add('everstory-stat-image');
      item.append(imageCell);
    }

    cells.filter((cell) => cell !== imageCell).forEach((cell, index) => {
      cell.classList.add(index === 0 ? 'everstory-stat-value' : 'everstory-stat-label');
      item.append(cell);
    });
    list.append(item);
  });

  block.replaceChildren(list);
}
