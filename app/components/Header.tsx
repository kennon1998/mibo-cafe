import {Suspense} from 'react';
import {Await, NavLink, useAsyncValue} from 'react-router';
import {
  type CartViewPayload,
  useAnalytics,
  useOptimisticCart,
} from '@shopify/hydrogen';
import type {HeaderQuery, CartApiQueryFragment} from 'storefrontapi.generated';
import {useAside} from '~/components/Aside';
import {
  BagIcon,
  LogoMark,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from '~/components/MiboArt';

interface HeaderProps {
  header: HeaderQuery;
  cart: Promise<CartApiQueryFragment | null>;
  isLoggedIn: Promise<boolean>;
  publicStoreDomain: string;
}

type Viewport = 'desktop' | 'mobile';

export function Header({
  header,
  isLoggedIn,
  cart,
  publicStoreDomain,
}: HeaderProps) {
  const {shop, menu} = header;
  return (
    <header className="mibo-header">
      <div className="mibo-container mibo-header-inner">
        <NavLink prefetch="intent" to="/" className="mibo-logo" end>
          <LogoMark />
          <span>{shop.name}</span>
        </NavLink>
        <HeaderMenu
          menu={menu}
          viewport="desktop"
          primaryDomainUrl={header.shop.primaryDomain.url}
          publicStoreDomain={publicStoreDomain}
        />
        <HeaderCtas isLoggedIn={isLoggedIn} cart={cart} />
      </div>
    </header>
  );
}

function menuItemClass({isActive}: {isActive: boolean}) {
  return isActive ? 'header-menu-item is-active' : 'header-menu-item';
}

export function HeaderMenu({
  menu,
  primaryDomainUrl,
  viewport,
  publicStoreDomain,
}: {
  menu: HeaderProps['header']['menu'];
  primaryDomainUrl: HeaderProps['header']['shop']['primaryDomain']['url'];
  viewport: Viewport;
  publicStoreDomain: HeaderProps['publicStoreDomain'];
}) {
  const className = `header-menu-${viewport}`;
  const {close} = useAside();

  return (
    <nav className={className} aria-label="Main">
      {viewport === 'mobile' && (
        <NavLink
          end
          onClick={close}
          prefetch="intent"
          className={menuItemClass}
          to="/"
        >
          Home
        </NavLink>
      )}
      {(menu || FALLBACK_HEADER_MENU).items.map((item) => {
        if (!item.url) return null;

        // if the url is internal, we strip the domain
        const url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          item.url.includes(primaryDomainUrl)
            ? new URL(item.url).pathname
            : item.url;
        return (
          <NavLink
            className={menuItemClass}
            end
            key={item.id}
            onClick={close}
            prefetch="intent"
            to={url}
          >
            {item.title}
          </NavLink>
        );
      })}
      {viewport === 'mobile' && (
        <NavLink
          onClick={close}
          prefetch="intent"
          className={menuItemClass}
          to="/account"
        >
          Account
        </NavLink>
      )}
    </nav>
  );
}

function HeaderCtas({
  isLoggedIn,
  cart,
}: Pick<HeaderProps, 'isLoggedIn' | 'cart'>) {
  return (
    <div className="header-ctas">
      <HeaderMenuMobileToggle />
      <SearchToggle />
      <NavLink
        prefetch="intent"
        to="/account"
        className="mibo-icon-btn mibo-account"
      >
        <UserIcon />
        <Suspense fallback={<span className="sr-only">Sign in</span>}>
          <Await
            resolve={isLoggedIn}
            errorElement={<span className="sr-only">Sign in</span>}
          >
            {(isLoggedIn) => (
              <span className="sr-only">
                {isLoggedIn ? 'Account' : 'Sign in'}
              </span>
            )}
          </Await>
        </Suspense>
      </NavLink>
      <CartToggle cart={cart} />
    </div>
  );
}

function HeaderMenuMobileToggle() {
  const {open} = useAside();
  return (
    <button
      type="button"
      className="mibo-icon-btn header-menu-mobile-toggle"
      aria-label="Open menu"
      onClick={() => open('mobile')}
    >
      <MenuIcon />
    </button>
  );
}

function SearchToggle() {
  const {open} = useAside();
  return (
    <button
      type="button"
      className="mibo-icon-btn"
      aria-label="Search"
      onClick={() => open('search')}
    >
      <SearchIcon />
    </button>
  );
}

function CartBadge({count}: {count: number}) {
  const {open} = useAside();
  const {publish, shop, cart, prevCart} = useAnalytics();

  return (
    <a
      href="/cart"
      className="mibo-bag"
      aria-label={`Bag, ${count} ${count === 1 ? 'item' : 'items'}`}
      onClick={(e) => {
        e.preventDefault();
        open('cart');
        publish('cart_viewed', {
          cart,
          prevCart,
          shop,
          url: window.location.href || '',
        } as CartViewPayload);
      }}
    >
      <BagIcon />
      <span className="mibo-bag-label">Bag</span>
      <span>{count}</span>
    </a>
  );
}

function CartToggle({cart}: Pick<HeaderProps, 'cart'>) {
  return (
    <Suspense fallback={<CartBadge count={0} />}>
      <Await resolve={cart}>
        <CartBanner />
      </Await>
    </Suspense>
  );
}

function CartBanner() {
  const originalCart = useAsyncValue() as CartApiQueryFragment | null;
  const cart = useOptimisticCart(originalCart);
  return <CartBadge count={cart?.totalQuantity ?? 0} />;
}

const FALLBACK_HEADER_MENU = {
  id: 'gid://shopify/Menu/fallback',
  items: [
    {
      id: 'fallback-shop-all',
      resourceId: null,
      tags: [],
      title: 'Shop all',
      type: 'HTTP',
      url: '/collections/all',
      items: [],
    },
    {
      id: 'fallback-charms',
      resourceId: null,
      tags: [],
      title: 'Charms',
      type: 'HTTP',
      url: '/collections/charms',
      items: [],
    },
    {
      id: 'fallback-cake-jars',
      resourceId: null,
      tags: [],
      title: 'Cake jars',
      type: 'HTTP',
      url: '/collections/cake-jars',
      items: [],
    },
    {
      id: 'fallback-seasonal',
      resourceId: null,
      tags: [],
      title: 'Seasonal',
      type: 'HTTP',
      url: '/collections/seasonal',
      items: [],
    },
  ],
};
