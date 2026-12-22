import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { Search, Heart, ShoppingBag, GitCompareArrows, Menu, X, Cpu, Tag, Wrench, Monitor, ChevronDown, MapPin, Truck, BookOpen } from 'lucide-react';
import { useCatalog } from '../hooks/useCatalog';
import { useShopping } from '../context/ShoppingContext';
import { getCatalog } from '../services/api';

export function Logo() {
  return <Link to="/" className="logo" aria-label="Techorion home"><span className="logo-mark"><Cpu size={24} strokeWidth={2.3} /></span><span>Tech<span className="logo-accent">orion</span></span></Link>;
}

function StoreFooter() {
  const pages = useCatalog('/articles', 'kind=page');
  return <footer className="store-footer">
    <div className="container">
      <div className="footer-columns">
        <div><Logo /><h3>Contact Us</h3><p><MapPin size={16} /> Bangladesh</p><p><Truck size={16} /> Cash on delivery</p></div>
        <div><h3>Information</h3><Link to="/articles">Journal</Link><Link to="/products">Product catalog</Link><Link to="/pc-builder">PC Builder</Link></div>
        <div><h3>Policies</h3>{pages.data?.length ? pages.data.map(page => <Link key={page.slug} to={'/articles/' + page.slug}>{page.title}</Link>) : <span>Policy pages will appear here when published.</span>}</div>
        <div><h3>Shopping</h3><Link to="/products?discount=true">Offers</Link><Link to="/wishlist">Wishlist</Link><Link to="/compare">Compare products</Link><Link to="/cart">Shopping cart</Link></div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Techorion. All rights reserved.</div>
    </div>
  </footer>;
}

export default function StoreLayout() {
  const categories = useCatalog('/categories');
  const { cart, wishlist, compare } = useShopping();
  const [search, setSearch] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [focused, setFocused] = useState(false);
  const [menu, setMenu] = useState(false);
  const [tools, setTools] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    if (search.trim().length < 2) { setSuggestions([]); return; }
    let active = true;
    const timer = setTimeout(() => {
      getCatalog('/products', { q: search, limit: 5 }).then(data => {
        if (active) setSuggestions(data.items);
      }).catch(() => { if (active) setSuggestions([]); });
    }, 250);
    return () => { active = false; clearTimeout(timer); };
  }, [search]);
  function submit(event) {
    event.preventDefault();
    if (search.trim()) navigate('/products?q=' + encodeURIComponent(search.trim()));
    setFocused(false); setSearch('');
  }
  return <>
    <header className="site-header">
      <div className="container header-main">
        <Logo />
        <form className="search" onSubmit={submit} onFocus={() => setFocused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
          <Search className="search-icon" size={19} /><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Type a product, brand or model..." aria-label="Search products" />
          <button type="submit"><Search size={16} /> Search</button>
          {focused && suggestions.length > 0 && search.length >= 2 && <div className="suggestions">{suggestions.map(product => <Link key={product.slug} to={'/product/' + product.slug} onClick={() => { setSearch(''); setFocused(false); }}>{product.title}</Link>)}</div>}
        </form>
        <div className="header-actions">
          <Link className="header-action" to="/products?discount=true" aria-label="Offers"><Tag size={17} /><span>Offers</span></Link>
          <div className="tools-wrap" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setTools(false); }} onKeyDown={event => { if (event.key === 'Escape') setTools(false); }}>
            <button className="header-action" onClick={() => setTools(!tools)} aria-expanded={tools}><Wrench size={17} /><span>Tools</span><ChevronDown size={13} /></button>
            {tools && <div className="tools-menu"><Link to="/compare" onClick={() => setTools(false)}>Compare products</Link><Link to="/pc-builder" onClick={() => setTools(false)}>PC Builder</Link><Link to="/products" onClick={() => setTools(false)}>Browse catalog</Link></div>}
          </div>
          <Link className="header-action builder-action" to="/pc-builder"><Monitor size={18} /><span>PC Builder</span></Link>
          <Link className="header-action journal-action" to="/articles"><BookOpen size={18} /><span>Journal</span></Link>
          <Link className="header-action icon-action" to="/compare" aria-label="Comparison"><GitCompareArrows size={19} />{compare.length > 0 && <b>{compare.length}</b>}</Link>
          <Link className="header-action icon-action" to="/wishlist" aria-label="Wishlist"><Heart size={19} />{wishlist.length > 0 && <b>{wishlist.length}</b>}</Link>
          <Link className="header-action icon-action" to="/cart" aria-label="Cart"><ShoppingBag size={19} />{cart.length > 0 && <b>{cart.length}</b>}</Link>
        </div>
        <button className="mobile-menu icon-button" onClick={() => setMenu(!menu)} aria-label="Toggle categories" aria-expanded={menu}>{menu ? <X /> : <Menu />}</button>
      </div>
      <nav className={'category-nav ' + (menu ? 'open' : '')} aria-label="Product categories"><div className="container nav-inner">
        <Link className="mobile-nav-action" to="/pc-builder" onClick={() => setMenu(false)}>PC Builder</Link>
        <Link className="mobile-nav-action" to="/articles" onClick={() => setMenu(false)}>Journal</Link>
        <Link className="mobile-nav-action" to="/products?discount=true" onClick={() => setMenu(false)}>Offers</Link>
        <NavLink to="/products" onClick={() => setMenu(false)}>All products</NavLink>
        {(categories.data || []).filter(category => !category.parent).map(category => <Link key={category.slug} to={'/products?category=' + category.slug} onClick={() => setMenu(false)}>{category.name}</Link>)}
      </div></nav>
    </header>
    <main><Outlet /></main>
    <StoreFooter />
  </>;
}
