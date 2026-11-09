import {Suspense} from 'react';
import {Await, Link} from 'react-router';
import type {FooterQuery, HeaderQuery} from 'storefrontapi.generated';
import {MIBO} from '~/lib/mibo';

interface FooterProps {
  footer: Promise<FooterQuery | null>;
  header: HeaderQuery;
  publicStoreDomain: string;
}

type MenuItem = {id: string; title: string; url?: string | null};

export function Footer({
  footer: footerPromise,
  header,
  publicStoreDomain,
}: FooterProps) {
  const primaryDomainUrl = header.shop.primaryDomain?.url ?? '';
  const year = new Date().getFullYear();

  return (
    <footer className="mibo-footer">
      <div className="mibo-container mibo-footer-grid">
        <div className="mibo-footer-brand">
          <span className="mibo-footer-name">{header.shop.name}</span>
          <p>{MIBO.footerBlurb}</p>
        </div>
        <FooterColumn
          label="Shop"
          items={header.menu?.items ?? []}
          primaryDomainUrl={primaryDomainUrl}
          publicStoreDomain={publicStoreDomain}
        />
        <Suspense
          fallback={
            <FooterColumn
              label="Help"
              items={FALLBACK_FOOTER_MENU}
              primaryDomainUrl={primaryDomainUrl}
              publicStoreDomain={publicStoreDomain}
            />
          }
        >
          <Await resolve={footerPromise}>
            {(footer) => (
              <FooterColumn
                label="Help"
                items={footer?.menu?.items ?? FALLBACK_FOOTER_MENU}
                primaryDomainUrl={primaryDomainUrl}
                publicStoreDomain={publicStoreDomain}
              />
            )}
          </Await>
        </Suspense>
        <nav className="mibo-footer-col" aria-label="Follow">
          <span className="mibo-footer-label">Follow</span>
          <a href={MIBO.tiktokUrl} target="_blank" rel="noopener noreferrer">
            TikTok {MIBO.tiktokHandle}
          </a>
        </nav>
      </div>
      <div className="mibo-container mibo-footer-base">
        <p>
          © {year} {header.shop.name}
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  label,
  items,
  primaryDomainUrl,
  publicStoreDomain,
}: {
  label: string;
  items: MenuItem[];
  primaryDomainUrl: string;
  publicStoreDomain: string;
}) {
  if (!items.length) return null;
  return (
    <nav className="mibo-footer-col" aria-label={label}>
      <span className="mibo-footer-label">{label}</span>
      {items.map((item) => {
        if (!item.url) return null;
        // if the url is internal, we strip the domain
        const url =
          item.url.includes('myshopify.com') ||
          item.url.includes(publicStoreDomain) ||
          (primaryDomainUrl && item.url.includes(primaryDomainUrl))
            ? new URL(item.url).pathname
            : item.url;
        const isExternal = !url.startsWith('/');
        return isExternal ? (
          <a href={url} key={item.id} rel="noopener noreferrer" target="_blank">
            {item.title}
          </a>
        ) : (
          <Link key={item.id} prefetch="intent" to={url}>
            {item.title}
          </Link>
        );
      })}
    </nav>
  );
}

const FALLBACK_FOOTER_MENU: MenuItem[] = [
  {id: 'privacy', title: 'Privacy policy', url: '/policies/privacy-policy'},
  {id: 'refund', title: 'Refund policy', url: '/policies/refund-policy'},
  {id: 'shipping', title: 'Shipping policy', url: '/policies/shipping-policy'},
  {id: 'terms', title: 'Terms of service', url: '/policies/terms-of-service'},
];
