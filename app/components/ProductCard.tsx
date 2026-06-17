import {flattenConnection, Image, Money, useMoney} from '@shopify/hydrogen';
import type {MoneyV2, Product} from '@shopify/hydrogen/storefront-api-types';

import type {ProductCardFragment} from 'storefrontapi.generated';
import {Link} from '~/components/Link';
import {AddToCartButton} from '~/components/AddToCartButton';
import {isDiscounted, isNewArrival} from '~/lib/utils';
import {getProductPlaceholder} from '~/lib/placeholders';

export function ProductCard({
  product,
  label,
  className,
  loading,
  onClick,
  quickAdd,
}: {
  product: ProductCardFragment;
  label?: string;
  className?: string;
  loading?: HTMLImageElement['loading'];
  onClick?: () => void;
  quickAdd?: boolean;
}) {
  const cardProduct: Product = product?.variants
    ? (product as Product)
    : getProductPlaceholder();

  if (!cardProduct?.variants?.nodes?.length) return null;

  const firstVariant = flattenConnection(cardProduct.variants)[0];
  if (!firstVariant) return null;

  const {image, price, compareAtPrice} = firstVariant;

  let cardLabel = label;
  if (!cardLabel) {
    if (isDiscounted(price as MoneyV2, compareAtPrice as MoneyV2)) {
      cardLabel = 'Sale';
    } else if (isNewArrival(product.publishedAt)) {
      cardLabel = 'New';
    }
  }

  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '0.75rem'}}>
      <Link
        onClick={onClick}
        to={`/products/${product.handle}`}
        prefetch="viewport"
        style={{display: 'block', textDecoration: 'none'}}
      >
        {/* Image container */}
        <div style={{
          position: 'relative', overflow: 'hidden',
          background: '#f0eeea', aspectRatio: '4/5',
        }}>
          {image ? (
            <Image
              className="product-img"
              sizes="(min-width: 64em) 25vw, (min-width: 48em) 30vw, 45vw"
              aspectRatio="4/5"
              data={image}
              alt={image.altText || product.title}
              loading={loading}
              style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}
            />
          ) : (
            <div style={{width: '100%', height: '100%', background: '#e8e4de'}} />
          )}

          {/* Badge */}
          {cardLabel && (
            <span style={{
              position: 'absolute', top: '0.75rem', left: '0.75rem',
              fontSize: '0.5rem', fontWeight: 500,
              letterSpacing: '0.2em', textTransform: 'uppercase',
              color: 'var(--ink)',
              background: 'rgba(255,255,255,0.9)',
              padding: '0.2rem 0.5rem',
            }}>
              {cardLabel}
            </span>
          )}
        </div>

        {/* Info */}
        <div style={{paddingTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.2rem'}}>
          <p style={{
            fontSize: '0.8rem', fontWeight: 400,
            color: 'var(--ink)',
            overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
          }}>
            {product.title}
          </p>
          <div style={{display: 'flex', gap: '0.6rem', alignItems: 'center'}}>
            <span style={{fontSize: '0.78rem', color: 'var(--muted)'}}>
              <Money withoutTrailingZeros data={price!} />
            </span>
            {isDiscounted(price as MoneyV2, compareAtPrice as MoneyV2) && (
              <CompareAtPrice data={compareAtPrice as MoneyV2} />
            )}
          </div>
        </div>
      </Link>

      {/* Quick add */}
      {quickAdd && firstVariant.availableForSale && (
        <AddToCartButton
          lines={[{quantity: 1, merchandiseId: firstVariant.id}]}
          variant="secondary"
          style={{
            marginTop: '0.25rem',
            fontSize: '0.6rem', fontWeight: 500,
            letterSpacing: '0.15em', textTransform: 'uppercase',
            padding: '0.65rem', border: '1px solid var(--border)',
            background: 'transparent', color: 'var(--ink)',
            width: '100%', cursor: 'pointer',
            transition: 'background 0.2s, color 0.2s',
          }}
        >
          Add to Cart
        </AddToCartButton>
      )}
      {quickAdd && !firstVariant.availableForSale && (
        <button
          disabled
          style={{
            marginTop: '0.25rem',
            fontSize: '0.6rem', fontWeight: 500,
            letterSpacing: '0.15em', textTransform: 'uppercase',
            padding: '0.65rem', border: '1px solid var(--border)',
            background: 'transparent', color: 'var(--muted)',
            width: '100%', cursor: 'not-allowed',
          }}
        >
          Sold Out
        </button>
      )}
    </div>
  );
}

function CompareAtPrice({data, className}: {data: MoneyV2; className?: string}) {
  const {currencyNarrowSymbol, withoutTrailingZerosAndCurrency} = useMoney(data);
  return (
    <span className="strike" style={{fontSize: '0.75rem', color: 'var(--muted)', opacity: 0.6}}>
      {currencyNarrowSymbol}{withoutTrailingZerosAndCurrency}
    </span>
  );
}
