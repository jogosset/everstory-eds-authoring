export default function decorate(block) {
  const list = document.createElement('div');
  list.className = 'es_faq-list';

  [...block.children].forEach((row) => {
    const [question, answer] = [...row.children];
    if (!question) return;

    const item = document.createElement('details');
    item.className = 'es_faq-item';
    const summary = document.createElement('summary');
    summary.append(question);
    if (answer) answer.classList.add('es_faq-answer');
    item.append(summary);
    if (answer) item.append(answer);
    list.append(item);
  });

  if (list.childElementCount) block.replaceChildren(list);
}
