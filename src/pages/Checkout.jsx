import { useRef, useState } from 'react';
import { Link } from 'react-router';
import { useShopping } from '../context/ShoppingContext';
import { useCatalog } from '../hooks/useCatalog';
import { api } from '../services/api';
import { money } from '../utils/format';

export default function Checkout() {
  const { cart, clearCart } = useShopping();
  const shipping = useCatalog('/shipping');
  const requestId = useRef(crypto.randomUUID());
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState('');
  const [coupon, setCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  const subtotal = cart.reduce((sum, item) => sum + item.sellingPrice * item.quantity, 0);
  async function applyCoupon() {
    setCouponError(''); setCoupon(null);
    try {
      const response = await api.post('/coupons/quote', { code, items: cart.map(item => ({ slug: item.slug, quantity: item.quantity })) });
      setCoupon(response.data.data);
    } catch { setCouponError('Coupon is unavailable for this order.'); }
  }
  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError('');
    const contact = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await api.post('/checkout', {
        requestId: requestId.current, contact, couponCode: coupon?.code,
        items: cart.map(item => ({ slug: item.slug, quantity: item.quantity }))
      });
      setOrder(response.data.data);
      clearCart();
    } catch (failure) {
      setError(failure.response?.data?.error || 'Could not place the order. Please try again.');
    } finally { setBusy(false); }
  }
  if (order) return <div className="container page"><div className="notice"><h1>Order received</h1><p>Order {order.number}</p><p>Total {money(order.total)} · Cash on delivery</p><Link className="text-link" to="/products">Continue shopping</Link></div></div>;
  if (!cart.length) return <div className="container page"><div className="notice"><p>Your cart is empty.</p><Link to="/products" className="text-link">Browse products</Link></div></div>;
  return <div className="container page">
    <div className="breadcrumb"><Link to="/">Home</Link> / <Link to="/cart">Cart</Link> / Checkout</div>
    <div className="page-heading"><span className="eyebrow">CASH ON DELIVERY</span><h1>Checkout</h1></div>
    <div className="builder-grid">
      <form className="builder-parts checkout-form" onSubmit={submit}>
        <h2>Delivery details</h2>
        <label>Full name<input name="name" required maxLength={300} autoComplete="name" /></label>
        <label>Phone number<input name="phone" type="tel" required maxLength={300} autoComplete="tel" /></label>
        <label>Email (optional)<input name="email" type="email" maxLength={254} autoComplete="email" /></label>
        <label>Address<input name="address" required maxLength={300} autoComplete="street-address" /></label>
        <label>City<input name="city" required maxLength={300} autoComplete="address-level2" /></label>
        {error && <p role="alert">{error}</p>}
        <button className="primary-button" disabled={busy || !shipping.data}>{busy ? 'Placing order…' : 'Place COD order'}</button>
      </form>
      <aside className="builder-summary"><h2>Order summary</h2>
        {cart.map(item => <p key={item.slug}>{item.title} × {item.quantity} <strong>{money(item.sellingPrice * item.quantity)}</strong></p>)}
        <p>Subtotal {money(subtotal)}</p>
        <div className="coupon-input"><input aria-label="Coupon code" placeholder="Coupon code" value={code} onChange={event => { setCode(event.target.value); setCoupon(null); }} /><button type="button" className="outline-button" onClick={applyCoupon}>Apply</button></div>
        {couponError && <p role="alert">{couponError}</p>}
        {coupon && <p>Coupon {coupon.code} · −{money(coupon.discount)}</p>}
        {shipping.loading ? <p>Loading delivery charge…</p> : shipping.error ? <p>{shipping.error}</p> : <>
          <p>Delivery {money(shipping.data.deliveryCharge)}</p><strong>{money((coupon?.subtotal ?? subtotal) - (coupon?.discount || 0) + shipping.data.deliveryCharge)}</strong>
        </>}
        <p>The final total is confirmed when the order is placed.</p>
      </aside>
    </div>
  </div>;
}
