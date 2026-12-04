export default function decorate(block) {
  const list = document.createElement('ul');

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;

    const card = document.createElement('li');
    card.className = 'es-products-card';
    cells.forEach((cell) => {
      const image = cell.querySelector('picture, img');
      cell.classList.add(image ? 'es-products-image' : 'es-products-copy');
      card.append(cell);

      if (!image) {
        const action = [...cell.children].reverse().find((child) => (
          child.matches('p') && child.querySelector('a[href]')
        ));
        const price = action?.previousElementSibling;
        if (price?.matches('p') && /^(?:from\s+)?(?:[$€£¥]\s*)?\d[\d,.]*(?:\s*[a-z]{3})?$/i.test(price.textContent.trim())) {
          const purchase = document.createElement('div');
          purchase.className = 'es-products-purchase';
          price.classList.add('es-products-price');
          action.classList.add('es-products-action');
          purchase.append(price, action);
          cell.append(purchase);
        }
      }
    });
    list.append(card);
  });

  if (list.childElementCount) block.replaceChildren(list);
}
