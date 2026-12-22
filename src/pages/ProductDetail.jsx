import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { Heart, GitCompareArrows, ShoppingBag } from 'lucide-react';
import { useCatalog } from '../hooks/useCatalog';
import { useShopping } from '../context/ShoppingContext';
import { money, discount } from '../utils/format';
import PageMetadata from '../components/PageMetadata';

export default function ProductDetail() {
  const { slug } = useParams();
  const { data: product, loading, error } = useCatalog('/products/' + encodeURIComponent(slug));
  const { view, addCart, toggle, wishlist, compare } = useShopping();
  const [quantity, setQuantity] = useState(1);
  const [imageIndex, setImageIndex] = useState(0);
  useEffect(() => {
    if (product) {
      view(product);
    }
    // Record each loaded product once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product]);
  useEffect(() => { setQuantity(1); setImageIndex(0); }, [slug]);
  if (loading) return <div className="container page"><div className="skeleton" /></div>;
  if (error || !product) return <div className="container page"><p className="notice">{error || 'Product not found.'}</p><Link to="/products">Back to catalog</Link></div>;
  const wished = wishlist.some(item => item.slug === slug);
  const comparing = compare.some(item => item.slug === slug);
  return <div className="container page">
    <PageMetadata title={product.title} description={(product.description || product.title).slice(0, 160)}
      structuredData={{ '@context': 'https://schema.org', '@type': 'Product', name: product.title, sku: product.sku,
        brand: { '@type': 'Brand', name: product.brand },
        image: (product.images || []).map(image => new URL(image, window.location.origin).href),
        offers: { '@type': 'Offer', priceCurrency: 'BDT', price: product.sellingPrice,
          availability: 'https://schema.org/' + (product.stock ? 'InStock' : 'OutOfStock') } }} />
    <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/products">Products</Link> / {product.title}</div>
    <div className="detail-grid">
      <div><div className="detail-image"><img src={product.images?.[imageIndex] || '/images/laptop.svg'} alt={product.title} /></div>
        {product.images?.length > 1 && <div className="thumbnails">{product.images.map((src, index) => <button key={src} onClick={() => setImageIndex(index)} className={'icon-button ' + (index === imageIndex ? 'selected' : '')}><img src={src} alt={'Product image ' + (index + 1)} /></button>)}</div>}
      </div>
      <div className="detail-info"><span className="eyebrow">{product.brand}</span><h1>{product.title}</h1><p className="muted">SKU {product.sku} · {product.category?.name}</p>
        <div className="price-row"><strong>{money(product.sellingPrice)}</strong>{discount(product) > 0 && <><del>{money(product.regularPrice)}</del><span className="discount inline">−{discount(product)}%</span></>}</div>
        <p className="stock-label">{product.stock > 0 ? 'In stock' : 'Out of stock'}</p>
        <p>{product.description}</p><p><strong>Warranty</strong> · {product.warranty || 'Not specified'}</p>
        <div className="detail-actions"><input aria-label="Quantity" type="number" min="1" max={product.stock || 1} value={quantity} onChange={e => setQuantity(Math.max(1, Math.min(product.stock || 1, Number(e.target.value) || 1)))} />
          <button className="primary-button" disabled={!product.stock} onClick={() => addCart(product, quantity)}><ShoppingBag size={18} /> Add to cart</button>
          <button className={'icon-button ' + (wished ? 'selected' : '')} aria-label="Toggle wishlist" onClick={() => toggle('wishlist', product)}><Heart size={19} /></button>
          <button className={'icon-button ' + (comparing ? 'selected' : '')} aria-label="Toggle comparison" onClick={() => toggle('compare', product)}><GitCompareArrows size={19} /></button>
        </div>
      </div>
    </div>
    <section className="section"><div className="section-heading"><h2>Specifications</h2></div>
      <dl className="spec-table">{Object.entries(product.specifications || {}).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
    </section>
  </div>;
}
