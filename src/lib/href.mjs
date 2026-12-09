// Locale-aware hrefs under the site base path. Never emits a double slash.
const trim = (b) => b.replace(/\/+$/, '');

export function localeHref(base, locale, path = '') {
  return `${trim(base)}/${locale}/${path.replace(/^\/+/, '')}`;
}

export function switchLocale(pathname, base, to) {
  const rest = pathname.slice(trim(base).length).replace(/^\/[^/]+/, '');
  return `${trim(base)}/${to}${rest || '/'}`;
}
