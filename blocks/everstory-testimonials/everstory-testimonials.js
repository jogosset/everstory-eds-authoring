let testimonialInstance = 0;

export default function decorate(block) {
  const rows = [...block.children].filter((row) => [...row.children].some((cell) => !cell.querySelector('picture, img')));
  if (!rows.length) return;

  const instance = testimonialInstance;
  testimonialInstance += 1;
  const slides = document.createElement('div');
  slides.className = 'everstory-testimonial-slides';
  const tabs = [];

  rows.forEach((row, index) => {
    const cells = [...row.children];
    const imageCell = cells.find((cell) => cell.querySelector('picture, img'));
    const textCells = cells.filter((cell) => cell !== imageCell);
    const quoteCell = textCells.shift();
    if (!quoteCell) return;

    const slideId = `everstory-testimonial-${instance}-slide-${index + 1}`;
    const tabId = `everstory-testimonial-${instance}-tab-${index + 1}`;
    const slide = document.createElement('article');
    slide.className = 'everstory-testimonial-slide';
    slide.id = slideId;
    slide.setAttribute('role', 'tabpanel');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${index + 1} of ${rows.length}`);
    slide.setAttribute('aria-labelledby', tabId);
    slide.tabIndex = 0;
    slide.hidden = index !== 0;

    const media = document.createElement('div');
    media.className = 'everstory-testimonial-image';
    if (imageCell) media.append(imageCell);
    else slide.classList.add('everstory-testimonial-no-image');

    const quote = document.createElement('blockquote');
    quote.className = 'everstory-testimonial-quote';
    quote.append(quoteCell);
    if (imageCell) slide.append(media);
    slide.append(quote);

    if (textCells.length) {
      const attribution = document.createElement('div');
      attribution.className = 'everstory-testimonial-attribution';
      textCells.forEach((cell) => attribution.append(cell));
      slide.append(attribution);
    }

    slides.append(slide);

    if (rows.length > 1) {
      const tab = document.createElement('button');
      tab.className = 'everstory-testimonial-tab';
      tab.id = tabId;
      tab.type = 'button';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-label', `Show testimonial ${index + 1}`);
      tab.setAttribute('aria-controls', slideId);
      tab.setAttribute('aria-selected', String(index === 0));
      tab.tabIndex = index === 0 ? 0 : -1;
      tabs.push(tab);
    }
  });

  if (!slides.childElementCount) return;

  const showSlide = (activeIndex) => {
    [...slides.children].forEach((slide, index) => {
      slide.hidden = index !== activeIndex;
      tabs[index]?.setAttribute('aria-selected', String(index === activeIndex));
      if (tabs[index]) tabs[index].tabIndex = index === activeIndex ? 0 : -1;
    });
  };

  block.replaceChildren(slides);
  if (tabs.length) {
    const tablist = document.createElement('div');
    tablist.className = 'everstory-testimonial-tabs';
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', 'Family testimonials');

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => showSlide(index));
      tab.addEventListener('keydown', (event) => {
        let nextIndex;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = tabs.length - 1;
        if (nextIndex === undefined) return;
        event.preventDefault();
        tabs[nextIndex].focus();
        showSlide(nextIndex);
      });
      tablist.append(tab);
    });

    block.append(tablist);
  }
}
