let heroInstance = 0;

export default function decorate(block) {
  const rows = [...block.children].filter((row) => row.children.length);
  const instance = heroInstance;
  heroInstance += 1;
  const slides = document.createElement('div');
  slides.className = 'everstory-hero-slides';

  const tabs = [];
  rows.forEach((row, index) => {
    const cells = [...row.children];
    const copy = cells.shift();
    if (!copy) return;

    const slideId = `everstory-hero-${instance}-slide-${index + 1}`;
    const tabId = `everstory-hero-${instance}-tab-${index + 1}`;
    const slide = document.createElement('section');
    slide.className = 'everstory-hero-slide';
    slide.id = slideId;
    slide.setAttribute('role', 'tabpanel');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${index + 1} of ${rows.length}`);
    slide.setAttribute('aria-labelledby', tabId);
    slide.tabIndex = 0;
    slide.hidden = index !== 0;

    const imageCells = cells.filter((cell) => cell.querySelector('picture, img'));
    const copyCells = cells.filter((cell) => !imageCells.includes(cell));
    const image = document.createElement('div');
    image.className = 'everstory-hero-image';
    imageCells.forEach((cell) => image.append(cell));
    const imageElement = image.querySelector('img');
    if (imageElement) {
      imageElement.loading = index === 0 ? 'eager' : 'lazy';
      if (index === 0) imageElement.fetchPriority = 'high';
    }

    copy.classList.add('everstory-hero-copy');
    const heading = copy.querySelector('h1, h2');
    if (heading) {
      heading.id = tabId;
      heading.tabIndex = -1;
    }
    copyCells.forEach((cell) => copy.append(cell));

    slide.append(image, copy);
    slides.append(slide);

    if (rows.length > 1) {
      const tab = document.createElement('button');
      tab.className = 'everstory-hero-tab';
      tab.id = tabId;
      tab.type = 'button';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-label', `Show slide ${index + 1}`);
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
    tablist.className = 'everstory-hero-tabs';
    tablist.setAttribute('role', 'tablist');
    tablist.setAttribute('aria-label', 'Featured stories');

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
