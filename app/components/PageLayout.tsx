import {useParams, Form, Await, useRouteLoaderData} from '@remix-run/react';
import useWindowScroll from 'react-use/esm/useWindowScroll';
import {Disclosure} from '@headlessui/react';
import {Suspense, useEffect, useMemo} from 'react';
import {CartForm} from '@shopify/hydrogen';

import {type LayoutQuery} from 'storefrontapi.generated';
import {Text, Heading} from '~/components/Text';
import {Link} from '~/components/Link';
import {Cart} from '~/components/Cart';
import {CartLoading} from '~/components/CartLoading';
import {Drawer, useDrawer} from '~/components/Drawer';
import {
  IconMenu,
  IconCaret,
  IconLogin,
  IconAccount,
  IconBag,
  IconSearch,
} from '~/components/Icon';
import {
  type EnhancedMenu,
  type ChildEnhancedMenuItem,
  useIsHomePath,
} from '~/lib/utils';
import {useIsHydrated} from '~/hooks/useIsHydrated';
import {useCartFetchers} from '~/hooks/useCartFetchers';
import type {RootLoader} from '~/root';

type LayoutProps = {
  children: React.ReactNode;
  layout?: LayoutQuery & {
    headerMenu?: EnhancedMenu | null;
    footerMenu?: EnhancedMenu | null;
  };
};

export function PageLayout({children, layout}: LayoutProps) {
  const {headerMenu, footerMenu} = layout || {};
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <div className="">
          <a href="#mainContent" className="sr-only">
            Skip to content
          </a>
        </div>
        {headerMenu && layout?.shop.name && (
          <Header title={layout.shop.name} menu={headerMenu} />
        )}
        <main role="main" id="mainContent" className="flex-grow">
          {children}
        </main>
      </div>
      {footerMenu && <Footer menu={footerMenu} />}
    </>
  );
}

function Header({title, menu}: {title: string; menu?: EnhancedMenu}) {
  const isHome = useIsHomePath();

  const {
    isOpen: isCartOpen,
    openDrawer: openCart,
    closeDrawer: closeCart,
  } = useDrawer();

  const {
    isOpen: isMenuOpen,
    openDrawer: openMenu,
    closeDrawer: closeMenu,
  } = useDrawer();

  const addToCartFetchers = useCartFetchers(CartForm.ACTIONS.LinesAdd);

  // toggle cart drawer when adding to cart
  useEffect(() => {
    if (isCartOpen || !addToCartFetchers.length) return;
    openCart();
  }, [addToCartFetchers, isCartOpen, openCart]);

  return (
    <>
      <CartDrawer isOpen={isCartOpen} onClose={closeCart} />
      {menu && (
        <MenuDrawer isOpen={isMenuOpen} onClose={closeMenu} menu={menu} />
      )}
      <DesktopHeader
        isHome={isHome}
        title={title}
        menu={menu}
        openCart={openCart}
      />
      <MobileHeader
        isHome={isHome}
        title={title}
        openCart={openCart}
        openMenu={openMenu}
      />
    </>
  );
}

function CartDrawer({isOpen, onClose}: {isOpen: boolean; onClose: () => void}) {
  const rootData = useRouteLoaderData<RootLoader>('root');
  if (!rootData) return null;

  return (
    <Drawer open={isOpen} onClose={onClose} heading="Cart" openFrom="right">
      <div className="grid">
        <Suspense fallback={<CartLoading />}>
          <Await resolve={rootData?.cart}>
            {(cart) => <Cart layout="drawer" onClose={onClose} cart={cart} />}
          </Await>
        </Suspense>
      </div>
    </Drawer>
  );
}

export function MenuDrawer({
  isOpen,
  onClose,
  menu,
}: {
  isOpen: boolean;
  onClose: () => void;
  menu: EnhancedMenu;
}) {
  return (
    <Drawer open={isOpen} onClose={onClose} openFrom="left" heading="Menu">
      <div className="grid">
        <MenuMobileNav menu={menu} onClose={onClose} />
      </div>
    </Drawer>
  );
}

function MenuMobileNav({
  menu,
  onClose,
}: {
  menu: EnhancedMenu;
  onClose: () => void;
}) {
  return (
    <nav className="grid gap-4 p-6 sm:gap-6 sm:px-12 sm:py-8">
      {/* Top level menu items */}
      {(menu?.items || []).map((item) => (
        <span key={item.id} className="block">
          <Link
            to={item.to}
            target={item.target}
            onClick={onClose}
            className={({isActive}) =>
              isActive ? 'pb-1 border-b -mb-px' : 'pb-1'
            }
          >
            <Text as="span" size="copy">
              {item.title}
            </Text>
          </Link>
        </span>
      ))}
    </nav>
  );
}

function MobileHeader({
  title,
  isHome,
  openCart,
  openMenu,
}: {
  title: string;
  isHome: boolean;
  openCart: () => void;
  openMenu: () => void;
}) {
  const params = useParams();

  return (
    <header
      role="banner"
      style={{
        position: 'sticky', top: 0, zIndex: 40,
        width: '100%', height: 'var(--height-nav)',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between',
        background: 'rgba(255,255,255,0.96)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border)',
        padding: '0 1.25rem',
      }}
      className="lg:hidden"
    >
      <button
        onClick={openMenu}
        style={{background: 'none', border: 'none', padding: '0.25rem', color: 'var(--ink)', display: 'flex'}}
      >
        <IconMenu />
      </button>

      <Link
        to="/"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: '1rem', fontWeight: 300,
          letterSpacing: '0.3em', textTransform: 'uppercase',
          color: 'var(--ink)', textDecoration: 'none',
        }}
      >
        {title}
      </Link>

      <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
        <Form
          method="get"
          action={params.locale ? `/${params.locale}/search` : '/search'}
        >
          <button
            type="submit"
            style={{background: 'none', border: 'none', padding: '0.25rem', color: 'var(--ink)', display: 'flex', cursor: 'pointer'}}
          >
            <IconSearch />
          </button>
        </Form>
        <CartCount isHome={isHome} openCart={openCart} />
      </div>
    </header>
  );
}

function DesktopHeader({
  isHome,
  menu,
  openCart,
  title,
}: {
  isHome: boolean;
  openCart: () => void;
  menu?: EnhancedMenu;
  title: string;
}) {
  const params = useParams();
  const {y} = useWindowScroll();
  const scrolled = y > 40;

  return (
    <header
      role="banner"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        width: '100%',
        height: 'var(--height-nav)',
        display: 'none',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.96)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        transition: 'border-color 0.3s ease',
      }}
      className="lg:flex"
    >
      {/* Left nav */}
      <nav style={{
        position: 'absolute', left: 'var(--site-pad)',
        display: 'flex', gap: '2rem', alignItems: 'center',
      }}>
        {(menu?.items || []).slice(0, Math.ceil((menu?.items?.length || 0) / 2)).map((item) => (
          <Link
            key={item.id}
            to={item.to}
            target={item.target}
            prefetch="intent"
            style={{
              fontSize: '0.65rem', fontWeight: 500,
              letterSpacing: '0.13em', textTransform: 'uppercase',
              color: 'var(--ink)', textDecoration: 'none',
            }}
            className="underline-grow"
          >
            {item.title}
          </Link>
        ))}
      </nav>

      {/* Logo centered */}
      <Link
        to="/"
        prefetch="intent"
        style={{
          position: 'absolute', left: '50%', transform: 'translateX(-50%)',
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: '1.1rem', fontWeight: 300,
          letterSpacing: '0.35em', textTransform: 'uppercase',
          color: 'var(--ink)', textDecoration: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        {title}
      </Link>

      {/* Right nav + actions */}
      <div style={{
        position: 'absolute', right: 'var(--site-pad)',
        display: 'flex', gap: '1.75rem', alignItems: 'center',
      }}>
        {(menu?.items || []).slice(Math.ceil((menu?.items?.length || 0) / 2)).map((item) => (
          <Link
            key={item.id}
            to={item.to}
            target={item.target}
            prefetch="intent"
            style={{
              fontSize: '0.65rem', fontWeight: 500,
              letterSpacing: '0.13em', textTransform: 'uppercase',
              color: 'var(--ink)', textDecoration: 'none',
            }}
            className="underline-grow"
          >
            {item.title}
          </Link>
        ))}
        <Form
          method="get"
          action={params.locale ? `/${params.locale}/search` : '/search'}
        >
          <button
            type="submit"
            style={{
              background: 'none', border: 'none', padding: 0,
              color: 'var(--ink)', cursor: 'pointer', display: 'flex',
            }}
          >
            <IconSearch />
          </button>
        </Form>
        <AccountLink className="mn-icon-link" />
        <CartCount isHome={isHome} openCart={openCart} />
      </div>
    </header>
  );
}

function AccountLink({className}: {className?: string}) {
  const rootData = useRouteLoaderData<RootLoader>('root');
  const isLoggedIn = rootData?.isLoggedIn;

  return (
    <Link to="/account" className={className}>
      <Suspense fallback={<IconLogin />}>
        <Await resolve={isLoggedIn} errorElement={<IconLogin />}>
          {(isLoggedIn) => (isLoggedIn ? <IconAccount /> : <IconLogin />)}
        </Await>
      </Suspense>
    </Link>
  );
}

function CartCount({
  isHome,
  openCart,
}: {
  isHome: boolean;
  openCart: () => void;
}) {
  const rootData = useRouteLoaderData<RootLoader>('root');
  if (!rootData) return null;

  return (
    <Suspense fallback={<Badge count={0} dark={isHome} openCart={openCart} />}>
      <Await resolve={rootData?.cart}>
        {(cart) => (
          <Badge
            dark={isHome}
            openCart={openCart}
            count={cart?.totalQuantity || 0}
          />
        )}
      </Await>
    </Suspense>
  );
}

function Badge({
  openCart,
  dark,
  count,
}: {
  count: number;
  dark: boolean;
  openCart: () => void;
}) {
  const isHydrated = useIsHydrated();

  const BadgeCounter = useMemo(
    () => (
      <>
        <IconBag />
        <div
          className={`${
            dark
              ? 'text-primary bg-contrast dark:text-contrast dark:bg-primary'
              : 'text-contrast bg-primary'
          } absolute bottom-1 right-1 text-[0.625rem] font-medium subpixel-antialiased h-3 min-w-[0.75rem] flex items-center justify-center leading-none text-center rounded-full w-auto px-[0.125rem] pb-px`}
        >
          <span>{count || 0}</span>
        </div>
      </>
    ),
    [count, dark],
  );

  return isHydrated ? (
    <button
      onClick={openCart}
      className="relative flex items-center justify-center w-8 h-8 focus:ring-primary/5"
    >
      {BadgeCounter}
    </button>
  ) : (
    <Link
      to="/cart"
      className="relative flex items-center justify-center w-8 h-8 focus:ring-primary/5"
    >
      {BadgeCounter}
    </Link>
  );
}

function Footer({menu}: {menu?: EnhancedMenu}) {
  return (
    <footer
      role="contentinfo"
      style={{
        background: 'var(--off)',
        borderTop: '1px solid var(--border)',
        paddingTop: '4rem',
        paddingBottom: '2.5rem',
        paddingLeft: 'var(--site-pad)',
        paddingRight: 'var(--site-pad)',
      }}
    >
      <div style={{
        maxWidth: 'var(--site-max)',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '3rem',
      }}>
        {/* Brand column */}
        <div>
          <p style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: '1.05rem', fontWeight: 300,
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: 'var(--ink)', marginBottom: '1rem',
          }}>
            Maison Noir
          </p>
          <p style={{fontSize: '0.75rem', color: 'var(--muted)', lineHeight: 1.8}}>
            Thoughtfully crafted clothing<br />for the modern wardrobe.
          </p>
        </div>

        {/* Nav columns */}
        {(menu?.items || []).map((item) => (
          <div key={item.id}>
            <p style={{
              fontSize: '0.6rem', fontWeight: 500,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--ink)', marginBottom: '1.25rem',
            }}>
              {item.title}
            </p>
            {item.items?.length > 0 && (
              <nav style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
                {item.items.map((sub: ChildEnhancedMenuItem) => (
                  <FooterLink key={sub.id} item={sub} />
                ))}
              </nav>
            )}
          </div>
        ))}
      </div>

      <div style={{
        maxWidth: 'var(--site-max)', margin: '3rem auto 0',
        borderTop: '1px solid var(--border)', paddingTop: '1.5rem',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: '0.5rem',
        fontSize: '0.65rem', color: 'var(--muted)',
        letterSpacing: '0.05em',
      }}>
        <span>&copy; {new Date().getFullYear()} Maison Noir. All rights reserved.</span>
        <span>Powered by Shopify Hydrogen</span>
      </div>
    </footer>
  );
}

const footerLinkStyle: React.CSSProperties = {
  fontSize: '0.75rem', color: 'var(--muted)',
  textDecoration: 'none', transition: 'color 0.2s',
};

function FooterLink({item}: {item: ChildEnhancedMenuItem}) {
  if (item.to.startsWith('http')) {
    return (
      <a href={item.to} target={item.target} rel="noopener noreferrer" style={footerLinkStyle}>
        {item.title}
      </a>
    );
  }

  return (
    <Link to={item.to} target={item.target} prefetch="intent" style={footerLinkStyle}>
      {item.title}
    </Link>
  );
}

