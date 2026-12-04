export default function decorate(block) {
  const [columns, ...footerRows] = [...block.children];
  columns?.classList.add('es_footer-columns');
  footerRows.forEach((row) => row.classList.add('es_footer-copyright'));
}
