export default function decorate(block) {
  const [notice, masthead, navigation] = [...block.children];
  notice?.classList.add('es_header-notice');
  masthead?.classList.add('es_header-masthead');
  navigation?.classList.add('es_header-navigation');

  if (masthead) {
    const [brand, search, utility] = [...masthead.children];
    brand?.classList.add('es_header-brand');
    search?.classList.add('es_header-search');
    utility?.classList.add('es_header-utility');
  }
}
