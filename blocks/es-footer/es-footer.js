export default function decorate(block) {
  const [columns, ...footerRows] = [...block.children];
  columns?.classList.add('es-footer-columns');
  footerRows.forEach((row) => row.classList.add('es-footer-copyright'));
}
