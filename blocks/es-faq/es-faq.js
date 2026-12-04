export default function decorate(block) {
  const list = document.createElement('div');
  list.className = 'es-faq-list';

  [...block.children].forEach((row) => {
    const [question, answer] = [...row.children];
    if (!question) return;

    const item = document.createElement('details');
    item.className = 'es-faq-item';
    const summary = document.createElement('summary');
    summary.append(question);
    if (answer) answer.classList.add('es-faq-answer');
    item.append(summary);
    if (answer) item.append(answer);
    list.append(item);
  });

  if (list.childElementCount) block.replaceChildren(list);
}
