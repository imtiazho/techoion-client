import { Link } from 'react-router';
import { Heart, GitCompareArrows, ShoppingBag, Zap } from 'lucide-react';
import { useShopping } from '../context/ShoppingContext';
import { discount, money } from '../utils/format';

export default function ProductCard({ product, showcase = false, deal = false }) {
  const { wishlist, compare, toggle, addCart } = useShopping();
  const wished = wishlist.some(item => item.slug === product.slug);
  const comparing = compare.some(item => item.slug === product.slug);
  const reduction = discount(product);
  return <article className={'product-card ' + (showcase ? 'showcase-card' : '')}>
    <div className="product-image">
      <Link to={'/product/' + product.slug} aria-label={'View ' + product.title}>
        <img src={product.images?.[0] || '/images/laptop.svg'} alt={product.title} loading="lazy" />
      </Link>
      {reduction > 0 && <span className="discount">{showcase ? 'Save: ' + money(product.regularPrice - product.sellingPrice) : '−' + reduction + '%'}</span>}
      <div className="image-actions">
        <button className={'icon-button ' + (wished ? 'selected' : '')} onClick={() => toggle('wishlist', product)} aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}><Heart size={16} fill={wished ? 'currentColor' : 'none'} /></button>
        {showcase && <><button className={'icon-button quick-action ' + (comparing ? 'selected' : '')} onClick={() => toggle('compare', product)} aria-label={comparing ? 'Remove from comparison' : 'Add to comparison'}><GitCompareArrows size={16} /></button>
          <button className="icon-button quick-action" disabled={!product.stock} onClick={() => addCart(product)} aria-label="Add to cart"><ShoppingBag size={16} /></button></>}
      </div>
    </div>
    <div className="product-info">
      {!showcase && <span className="brand-label">{product.brand}</span>}
      <Link className="product-title" to={'/product/' + product.slug}>{product.title}</Link>
      <div className="price-row"><strong>{money(product.sellingPrice)}</strong>{reduction > 0 && <del>{money(product.regularPrice)}</del>}</div>
      {showcase ? <Link className={'details-button ' + (deal ? 'deal-button' : '')} to={'/product/' + product.slug}>{deal && <Zap size={15} />}{deal ? 'View Deal' : 'View Details'}</Link>
        : <div className="card-actions">
          <button className="add-button" disabled={!product.stock} onClick={() => addCart(product)}><ShoppingBag size={16} /> {product.stock ? 'Add to cart' : 'Out of stock'}</button>
          <button className={'icon-button ' + (comparing ? 'selected' : '')} onClick={() => toggle('compare', product)} aria-label={comparing ? 'Remove from comparison' : 'Add to comparison'}><GitCompareArrows size={18} /></button>
        </div>}
    </div>
  </article>;
}
