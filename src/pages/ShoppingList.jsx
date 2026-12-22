import { Link } from 'react-router';
import { useShopping } from '../context/ShoppingContext';
import ProductCard from '../components/ProductCard';
import { money } from '../utils/format';

export default function ShoppingList({ kind }) {
  const shopping = useShopping();
  const items = shopping[kind];
  const title = { cart: 'Shopping cart', wishlist: 'Wishlist', compare: 'Product comparison' }[kind];
  const specKeys = kind === 'compare' ? [...new Set(items.flatMap(item => Object.keys(item.specifications || {})))] : [];
  return <div className="container page"><div className="breadcrumb"><Link to="/">Home</Link> / {title}</div>
    <div className="page-heading"><span className="eyebrow">YOUR SELECTION</span><h1>{title}</h1></div>
    {!items.length ? <div className="notice"><p>Nothing here yet.</p><Link className="text-link" to="/products">Browse products</Link></div>
      : kind === 'wishlist' ? <div className="product-grid">{items.map(item => <ProductCard key={item.slug} product={item} />)}</div>
      : kind === 'cart' ? <>
        <div className="cart-list">{items.map(item => <div className="cart-row" key={item.slug}>
          <img src={item.images?.[0] || '/images/laptop.svg'} alt="" /><div><Link to={'/product/' + item.slug}>{item.title}</Link><p>{money(item.sellingPrice)}</p></div>
          <input aria-label={'Quantity for ' + item.title} type="number" min="1" max={item.stock} value={item.quantity} onChange={e => shopping.setQuantity(item.slug, Number(e.target.value) || 1)} />
          <button className="plain-button" onClick={() => shopping.setQuantity(item.slug, 0)}>Remove</button>
        </div>)}</div>
        <div className="cart-total">Estimated subtotal <strong>{money(items.reduce((sum, item) => sum + item.sellingPrice * item.quantity, 0))}</strong></div>
        <p className="muted">Prices and availability are confirmed when you place your order.</p>
        <Link className="primary-button checkout-link" to="/checkout">Continue to COD checkout</Link>
      </> : <><div className="comparison"><table><thead><tr><th>Product</th>{items.map(item => <th key={item.slug}><Link to={'/product/' + item.slug}>{item.title}</Link><p><button className="plain-button" onClick={() => shopping.toggle('compare', item)}>Remove</button></p></th>)}</tr></thead>
        <tbody><tr><th>Price</th>{items.map(item => <td key={item.slug}>{money(item.sellingPrice)}</td>)}</tr><tr><th>Availability</th>{items.map(item => <td key={item.slug}>{item.stock ? 'In stock' : 'Out of stock'}</td>)}</tr>
          {specKeys.map(key => <tr key={key}><th>{key}</th>{items.map(item => <td key={item.slug}>{item.specifications?.[key] || '—'}</td>)}</tr>)}
        </tbody></table></div><button className="outline-button" onClick={() => items.forEach(item => shopping.toggle('compare', item))}>Clear comparison</button></>}
  </div>;
}
