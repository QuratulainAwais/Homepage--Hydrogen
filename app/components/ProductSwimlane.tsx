import type {HomepageFeaturedProductsQuery} from 'storefrontapi.generated';
import {ProductCard} from '~/components/ProductCard';
import {Link} from '~/components/Link';

const mockProducts = {nodes: new Array(8).fill('')};

type ProductSwimlaneProps = HomepageFeaturedProductsQuery & {
  title?: string;
  count?: number;
};

export function ProductSwimlane({
  title = 'Featured Products',
  products = mockProducts,
  count = 8,
}: ProductSwimlaneProps) {
  return (
    <section style={{
      padding: 'clamp(3rem, 6vw, 5.5rem) 0',
      background: 'var(--white)',
    }}>
      {/* Section header */}
      <div style={{
        paddingLeft: 'var(--site-pad)',
        paddingRight: 'var(--site-pad)',
        maxWidth: 'var(--site-max)',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        marginBottom: '2.5rem',
      }}>
        <h2 className="display" style={{
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          color: 'var(--ink)',
          lineHeight: 1.05,
        }}>
          {title}
        </h2>
        <Link
          to="/collections/all"
          style={{
            fontSize: '0.65rem', fontWeight: 500,
            letterSpacing: '0.18em', textTransform: 'uppercase',
            color: 'var(--muted)', textDecoration: 'none',
            flexShrink: 0,
          }}
          className="underline-grow"
        >
          View All →
        </Link>
      </div>

      {/* Horizontal scroll grid */}
      <div style={{
        paddingLeft: 'var(--site-pad)',
        paddingRight: 'var(--site-pad)',
        maxWidth: 'var(--site-max)',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '1.5rem',
      }}>
        {products.nodes.slice(0, count).map((product, i) => (
          <div key={product.id ?? i} className="mn-product-card reveal" style={{transitionDelay: `${i * 0.05}s`}}>
            <ProductCard product={product} loading={i < 4 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
    </section>
  );
}
