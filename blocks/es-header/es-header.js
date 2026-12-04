export default function decorate(block) {
  const [notice, masthead, navigation] = [...block.children];
  notice?.classList.add('es-header-notice');
  masthead?.classList.add('es-header-masthead');
  navigation?.classList.add('es-header-navigation');

  if (masthead) {
    const [brand, search, utility] = [...masthead.children];
    brand?.classList.add('es-header-brand');
    search?.classList.add('es-header-search');
    utility?.classList.add('es-header-utility');
  }
}
