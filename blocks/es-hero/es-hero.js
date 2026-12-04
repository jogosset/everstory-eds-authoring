export default function decorate(block) {
  const row = block.firstElementChild;
  if (!row) return;

  const cells = [...row.children];
  const copyCells = cells.filter((cell) => !cell.querySelector('picture, img'));
  const imageCells = cells.filter((cell) => cell.querySelector('picture, img'));
  const [copy, ...additionalCopy] = copyCells;
  if (!copy) return;

  copy.classList.add('es-hero-copy');
  additionalCopy.forEach((cell) => copy.append(cell));

  const inner = document.createElement('div');
  inner.className = 'es-hero-inner';
  inner.append(copy);

  const [image, ...additionalImages] = imageCells;
  if (image) {
    image.classList.add('es-hero-image');
    additionalImages.forEach((cell) => image.append(cell));
    inner.classList.add('has-image');
    inner.append(image);
  }

  block.replaceChildren(inner);
}
