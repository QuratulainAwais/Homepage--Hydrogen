import {Image} from '@shopify/hydrogen';

import type {HomepageFeaturedCollectionsQuery} from 'storefrontapi.generated';
import {Link} from '~/components/Link';

type FeaturedCollectionsProps = HomepageFeaturedCollectionsQuery & {
  title?: string;
  [key: string]: any;
};

export function FeaturedCollections({
  collections,
  title = 'Collections',
}: FeaturedCollectionsProps) {
  const haveCollections = collections?.nodes?.length > 0;
  if (!haveCollections) return null;

  const items = collections.nodes.filter((c) => c.image);

  return (
    <section style={{
      padding: 'clamp(3rem, 6vw, 5.5rem) 0',
      background: 'var(--off)',
    }}>
      <div style={{
        paddingLeft: 'var(--site-pad)',
        paddingRight: 'var(--site-pad)',
        maxWidth: 'var(--site-max)',
        margin: '0 auto',
      }}>
        {/* Header */}
        <div style={{
          display: 'flex', alignItems: 'baseline',
          justifyContent: 'space-between', marginBottom: '2.5rem',
        }}>
          <h2 className="display" style={{
            fontSize: 'clamp(2rem, 4vw, 3.5rem)',
            color: 'var(--ink)', lineHeight: 1.05,
          }}>
            {title}
          </h2>
          <Link
            to="/collections"
            style={{
              fontSize: '0.65rem', fontWeight: 500,
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: 'var(--muted)', textDecoration: 'none', flexShrink: 0,
            }}
            className="underline-grow"
          >
            All Collections →
          </Link>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.25rem',
        }}>
          {items.map((collection, i) => (
            <Link
              key={collection.id}
              to={`/collections/${collection.handle}`}
              style={{display: 'block', textDecoration: 'none'}}
            >
              <div
                className="mn-product-card reveal"
                style={{
                  position: 'relative', overflow: 'hidden',
                  background: '#e8e4de',
                  transitionDelay: `${i * 0.07}s`,
                }}
              >
                {/* Image */}
                <div style={{aspectRatio: '3/4', overflow: 'hidden'}}>
                  <Image
                    alt={`${collection.title} collection`}
                    data={collection.image!}
                    sizes="(max-width: 32em) 100vw, 33vw"
                    aspectRatio="3/4"
                    className="product-img"
                    style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}
                  />
                </div>

                {/* Label */}
                <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  padding: '1.5rem 1.25rem',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 100%)',
                }}>
                  <p style={{
                    color: '#fff',
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: '1.3rem', fontWeight: 300,
                    letterSpacing: '0.02em',
                  }}>
                    {collection.title}
                  </p>
                  <p style={{
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: '0.6rem', letterSpacing: '0.2em',
                    textTransform: 'uppercase', marginTop: '0.25rem',
                  }}>
                    Shop Now →
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
