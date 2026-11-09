import {Await, useLoaderData, Link} from 'react-router';
import type {Route} from './+types/_index';
import {Suspense, useState} from 'react';
import type {RecommendedProductsQuery} from 'storefrontapi.generated';
import {ProductItem} from '~/components/ProductItem';
import {CharmArt, PlayIcon, Wave} from '~/components/MiboArt';
import {MIBO} from '~/lib/mibo';

export const meta: Route.MetaFunction = () => {
  return [
    {title: 'Mibo Café | Handmade resin charms and cake jars'},
    {name: 'description', content: MIBO.tagline},
  ];
};

export async function loader({context}: Route.LoaderArgs) {
  // Deferred so the hero renders right away while products stream in
  const recommendedProducts = context.storefront
    .query(RECOMMENDED_PRODUCTS_QUERY)
    .catch((error: Error) => {
      // Log query errors, but don't throw them so the page can still render
      console.error(error);
      return null;
    });

  return {recommendedProducts};
}

export default function Homepage() {
  const {recommendedProducts} = useLoaderData<typeof loader>();
  return (
    <div className="mibo-home mibo-fullbleed">
      <Hero />
      <Wave color="var(--mibo-blush)" />
      <MenuSection />
      <Wave color="var(--mibo-blush)" flip />
      <CounterSection products={recommendedProducts} />
      <Wave color="var(--mibo-cocoa)" />
      <MadeSection />
      <SignupSection />
    </div>
  );
}

function Hero() {
  return (
    <section className="mibo-container mibo-hero">
      <div className="mibo-hero-copy">
        <p className="mibo-script mibo-script--pink">fresh from the counter</p>
        <h1 className="mibo-display">Tiny treats you can’t eat.</h1>
        <p className="mibo-lede">{MIBO.tagline}</p>
        <div className="mibo-actions">
          <Link
            to="/collections/all"
            prefetch="intent"
            className="mibo-btn mibo-btn--primary"
          >
            Shop the Counter
          </Link>
          <a
            href={MIBO.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mibo-btn mibo-btn--outline"
          >
            <PlayIcon />
            Watch on TikTok
          </a>
        </div>
      </div>
      <div className="mibo-case">
        <div className="mibo-case-top">
          <span className="mibo-script">today’s case</span>
          <span className="mibo-chip">Small batch</span>
        </div>
        <div className="mibo-case-glass">
          <div className="mibo-case-row">
            {MIBO.lineup.map((charm, index) => (
              <CharmArt
                // eslint-disable-next-line react/no-array-index-key
                key={index}
                kind={charm.kind}
                color={charm.color}
                className="mibo-case-charm"
              />
            ))}
          </div>
          <div className="mibo-case-plank" />
        </div>
        <p className="mibo-case-note">
          Every piece is piped by hand, so no two are exactly alike.
        </p>
      </div>
    </section>
  );
}

function MenuSection() {
  return (
    <section className="mibo-band mibo-band--blush" id="menu">
      <div className="mibo-container mibo-section">
        <div className="mibo-section-head">
          <div>
            <p className="mibo-script">what’s on the menu</p>
            <h2 className="mibo-h2">Pick your treat</h2>
          </div>
          <Link to="/collections/all" prefetch="intent" className="mibo-link">
            See everything
          </Link>
        </div>
        <div className="mibo-menu-grid">
          {MIBO.categories.map((category) => (
            <Link
              key={category.handle}
              to={`/collections/${category.handle}`}
              prefetch="intent"
              className="mibo-menu-card"
            >
              <img
                className="mibo-menu-photo"
                src={category.image}
                alt={category.alt}
                width={900}
                height={900}
                loading="lazy"
              />
              <h3>{category.title}</h3>
              <p>{category.blurb}</p>
              <span className="mibo-menu-cta">{category.cta}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CounterSection({
  products,
}: {
  products: Promise<RecommendedProductsQuery | null>;
}) {
  return (
    <section className="mibo-container mibo-section" id="counter">
      <div className="mibo-section-head">
        <div>
          <p className="mibo-script mibo-script--pink">out of the mold</p>
          <h2 className="mibo-h2">On the counter</h2>
        </div>
        <Link to="/collections/all" prefetch="intent" className="mibo-link">
          Shop all
        </Link>
      </div>
      <Suspense fallback={<PlaceholderGrid />}>
        <Await resolve={products} errorElement={<PlaceholderGrid />}>
          {(response) => {
            const nodes = response?.products.nodes ?? [];
            if (!nodes.length) return <PlaceholderGrid />;
            return (
              <div className="mibo-grid">
                {nodes.map((product) => (
                  <ProductItem key={product.id} product={product} />
                ))}
              </div>
            );
          }}
        </Await>
      </Suspense>
    </section>
  );
}

/** Shown until Mibo Café has real products in Shopify. */
function PlaceholderGrid() {
  return (
    <div className="mibo-grid">
      {MIBO.placeholderProducts.map((item) => (
        <div key={item.name} className="mibo-card mibo-card--placeholder">
          <div className="mibo-card-media" style={{background: item.tint}}>
            {item.image ? (
              <img
                src={item.image}
                alt={item.alt ?? item.name}
                width={900}
                height={900}
                loading="lazy"
              />
            ) : (
              <CharmArt
                kind={item.kind ?? 'heart'}
                color={item.color ?? '#EC4F8F'}
                className="mibo-card-art"
              />
            )}
          </div>
          <div className="mibo-card-body">
            <span className="mibo-card-type">{item.type}</span>
            <span className="mibo-card-title">{item.name}</span>
            <span className="mibo-card-price">Coming soon</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function MadeSection() {
  return (
    <section className="mibo-band mibo-band--cocoa" id="made">
      <div className="mibo-container mibo-made">
        <div className="mibo-made-copy">
          <p className="mibo-script mibo-script--blush">pour, pipe, sparkle</p>
          <h2 className="mibo-h2">Watch it get made</h2>
          <p>
            Every piece starts as a pour, a pipe or a sprinkle. New batches show
            up on TikTok before they hit the shop.
          </p>
          <a
            href={MIBO.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mibo-btn mibo-btn--blush"
          >
            Follow {MIBO.tiktokHandle}
          </a>
        </div>
        <div className="mibo-videos">
          {MIBO.videos.map((video) => (
            <a
              key={video.title}
              href={MIBO.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mibo-video"
            >
              <div className="mibo-video-tile">
                <img
                  src={video.image}
                  alt=""
                  width={540}
                  height={960}
                  loading="lazy"
                />
                <span className="mibo-play">
                  <PlayIcon />
                </span>
              </div>
              <span className="mibo-video-title">{video.title}</span>
              <span className="mibo-video-meta">Watch on TikTok</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function SignupSection() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="mibo-signup">
      <div className="mibo-container mibo-signup-inner">
        <div className="mibo-signup-copy">
          <h2 className="mibo-h2">Get first dibs on new drops</h2>
          <p>
            One email when a fresh batch hits the counter. No spam, just
            sprinkles.
          </p>
        </div>
        {/* Placeholder: connects to Shopify customer marketing before launch */}
        <form
          className="mibo-signup-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSubmitted(true);
          }}
        >
          <label htmlFor="signup-email">Email address</label>
          <div className="mibo-signup-row">
            <input
              id="signup-email"
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />
            <button type="submit" className="mibo-btn mibo-btn--dark">
              Count me in
            </button>
          </div>
          {submitted ? (
            <p role="status" className="mibo-signup-status">
              Signups open at launch. Follow {MIBO.tiktokHandle} for now!
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}

const RECOMMENDED_PRODUCTS_QUERY = `#graphql
  fragment RecommendedProduct on Product {
    id
    title
    handle
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    featuredImage {
      id
      url
      altText
      width
      height
    }
  }
  query RecommendedProducts ($country: CountryCode, $language: LanguageCode)
    @inContext(country: $country, language: $language) {
    products(first: 6, sortKey: UPDATED_AT, reverse: true) {
      nodes {
        ...RecommendedProduct
      }
    }
  }
` as const;
