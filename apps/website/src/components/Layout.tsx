import { UfButton, UfDrawer, UfIcon } from '@unframed/react';
import { Suspense, useEffect, useState } from 'react';
import { NavLink, Outlet, ScrollRestoration, useLocation, useOutletContext } from 'react-router';
import { isActive, navSections } from '../nav';
import { LinkButton } from './LinkButton';
import { SiteSearch } from './SiteSearch';
import { LogoMark } from './Logo';

export type Theme = 'light' | 'dark';

/** The site's current light or dark mode, for pages that render previews in it. */
export const useSiteTheme = () => useOutletContext<Theme>();

/**
 * The navigation on phones: a Menu button that opens it in a <uf-drawer>, each
 * page a <uf-button> link. Links navigate inside the app and close the drawer.
 */
function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const current = navSections.flatMap((s) => s.links).find((entry) => isActive(entry, pathname));

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="docs-menu">
      <UfButton variant="outline" size="sm" aria-expanded={open ? 'true' : 'false'} onClick={() => setOpen(true)}>
        Menu
      </UfButton>
      {current && <span className="docs-menu__current">{current.label}</span>}
      <UfDrawer
        className="docs-menu__drawer"
        label="Documentation"
        placement="start"
        open={open}
        lightDismiss
        onUfShow={(event) => {
          // Long list: start with the current page in view.
          (event.currentTarget as HTMLElement).querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'center' });
        }}
        onUfHide={() => setOpen(false)}
      >
        <nav className="docs-menu__nav" aria-label="Documentation">
          {navSections.map((section) => (
            <section key={section.heading} className="docs-menu__section">
              <h2 className="docs-menu__heading">{section.heading}</h2>
              {section.links.map((entry) => {
                const active = isActive(entry, pathname);
                return (
                  <LinkButton
                    key={entry.to}
                    to={entry.to}
                    className={`docs-menu__link${active ? ' docs-menu__link--active' : ''}`}
                    variant="ghost"
                    current={active}
                  >
                    {entry.label}
                  </LinkButton>
                );
              })}
            </section>
          ))}
        </nav>
      </UfDrawer>
    </div>
  );
}

/** The header's sections: highlighted on any page under them, marked current on their own page. */
const headerLinks = [
  { to: '/docs/getting-started', label: 'Docs', section: '/docs' },
  { to: '/components', label: 'Components', section: '/components' },
];

/** The visitor's saved choice, or dark: the site's default look. */
function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem('uf-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage can be unavailable (private mode); use the default.
  }
  return 'dark';
}

export function Layout() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const { pathname } = useLocation();
  const inDocs = pathname.startsWith('/docs') || pathname.startsWith('/components');

  useEffect(() => {
    document.documentElement.dataset.ufTheme = theme;
    try {
      localStorage.setItem('uf-theme', theme);
    } catch {
      // Not persisted; the toggle still works for this visit.
    }
  }, [theme]);

  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <>
      <header className="site-header" data-uf-theme="dark">
        <div className="site-header__inner">
          <div className="site-header__start">
            <NavLink to="/" className="site-header__logo">
              <LogoMark className="site-header__logo-mark" />
              Unframed
            </NavLink>
            <nav className="site-header__nav" aria-label="Main">
              {headerLinks.map((link) => (
                <LinkButton
                  key={link.to}
                  to={link.to}
                  variant="ghost"
                  size="sm"
                  className={`site-header__link${pathname.startsWith(link.section) ? ' site-header__link--active' : ''}`}
                  current={pathname === link.to}
                >
                  {link.label}
                </LinkButton>
              ))}
            </nav>
          </div>
          <SiteSearch theme={theme} />
          <UfButton variant="ghost" size="sm" label={`Switch to ${next} theme`} onClick={() => setTheme(next)}>
            <UfIcon slot="prefix" name={theme === 'dark' ? 'sun' : 'moon'} />
          </UfButton>
        </div>
      </header>

      {inDocs ? (
        <div className="docs-layout">
          <MobileMenu pathname={pathname} />
          <nav className="docs-layout__sidebar sidebar" aria-label="Documentation">
            {navSections.map((section) => (
              <div key={section.heading} className="sidebar__section">
                <h4 className="sidebar__heading">{section.heading}</h4>
                {section.links.map((entry) => {
                  const active = isActive(entry, pathname);
                  return (
                    <LinkButton
                      key={entry.to}
                      to={entry.to}
                      variant="ghost"
                      size="sm"
                      className={`sidebar__link${active ? ' sidebar__link--active' : ''}`}
                      current={active}
                    >
                      {entry.label}
                    </LinkButton>
                  );
                })}
              </div>
            ))}
          </nav>
          <main className="docs-layout__content">
            <Suspense fallback={null}>
              <Outlet context={theme} />
            </Suspense>
          </main>
        </div>
      ) : (
        <main>
          <Suspense fallback={null}>
            <Outlet context={theme} />
          </Suspense>
        </main>
      )}

      <footer className="site-footer">
        <div className="site-footer__inner">
          <span className="site-footer__about">
            <NavLink to="/" className="site-footer__brand">
              <LogoMark className="site-footer__brand-mark" />
              Unframed
            </NavLink>
            <span>
              MIT licensed. Built with{' '}
              <UfButton variant="link" size="sm" href="https://lit.dev/" target="_blank">
                Lit
              </UfButton>
              .
            </span>
          </span>
          <span className="site-footer__credit">
            Made by{' '}
            <UfButton variant="link" size="sm" href="https://p-db.github.io/" target="_blank">
              Patrizio Di Bartolomeo
            </UfButton>
          </span>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  );
}
