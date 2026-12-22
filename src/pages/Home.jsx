import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCatalog } from '../hooks/useCatalog';
import { useShopping } from '../context/ShoppingContext';
import CategoryIcon from '../components/CategoryIcon';
import ProductCard from '../components/ProductCard';
import PromoBanners from '../components/PromoBanners';
import Newsletter from '../components/Newsletter';
import PageMetadata from '../components/PageMetadata';

const collections = [
  { source: 'discount', title: 'Flash Sale', subtitle: 'Discounted products in the catalog' },
  { source: 'featured', title: 'Featured Products', subtitle: 'Handpicked technology for your setup' },
  { source: 'newest', title: 'Latest Products', subtitle: 'Explore the newest arrivals' },
  { source: 'bestSeller', title: 'Best Sellers', subtitle: 'Popular picks from the catalog' }
];

function ProductSection({ source, title, subtitle }) {
  const [page, setPage] = useState(1);
  const filter = source === 'newest' ? '' : source + '=true';
  const query = new URLSearchParams(filter);
  query.set('limit', '6'); query.set('page', String(page));
  const { data, loading, error } = useCatalog('/products', query.toString());
  const link = '/products' + (filter ? '?' + filter : '');
  if (!loading && !error && !data?.items.length) return null;
  return <section className={'showcase-section ' + (source === 'discount' ? 'sale-section' : '')}>
    <div className="showcase-heading">
      <div><h2>{title}</h2><p>{subtitle}</p></div>
      <div className="section-controls">
        <button className="round-control" disabled={page <= 1 || loading} onClick={() => setPage(value => value - 1)} aria-label={'Previous ' + title}><ChevronLeft size={19} /></button>
        <button className="round-control" disabled={loading || !data || page >= data.pages} onClick={() => setPage(value => value + 1)} aria-label={'Next ' + title}><ChevronRight size={19} /></button>
        <Link className="view-all" to={link}>View All <ArrowRight size={15} /></Link>
      </div>
    </div>
    {loading ? <div className="showcase-grid">{Array.from({ length: 6 }, (_, i) => <div className="skeleton" key={i} />)}</div>
      : error ? <p className="notice">{error}</p>
      : <div className="showcase-grid">{data.items.map(product => <ProductCard key={product.slug} product={product} showcase deal={source === 'discount'} />)}</div>}
  </section>;
}

export default function Home() {
  const categories = useCatalog('/categories');
  const content = useCatalog('/storefront');
  const { viewed } = useShopping();
  const [allCategories, setAllCategories] = useState(false);
  const roots = (categories.data || []).filter(category => !category.parent);
  const enabled = content.data?.sections;
  const visibleCollections = enabled ? collections.filter(item => enabled.some(section => section.source === item.source && section.enabled)) : collections;
  return <div className="container home">
    <PageMetadata title="Technology Store" description="Browse laptops, components and accessories at Techorion." />
    <PromoBanners hero={content.data?.hero} categories={roots} />
    <section className="home-categories">
      <div className="showcase-heading"><div><h2>Featured Categories</h2><p>Explore our range of technology products</p></div>
        {roots.length > 16 && <button className="view-all" onClick={() => setAllCategories(!allCategories)}>{allCategories ? 'Show less' : 'All categories'} <ArrowRight size={15} /></button>}
      </div>
      {categories.loading ? <p className="notice">Loading categories…</p> : categories.error ? <p className="notice">{categories.error}</p>
        : <div className="home-category-grid">{(allCategories ? roots : roots.slice(0, 16)).map(category =>
          <Link className="home-category" key={category.slug} to={'/products?category=' + category.slug}>
            <CategoryIcon slug={category.slug} size={30} /><span>{category.name}</span>
          </Link>)}</div>}
    </section>
    {visibleCollections.map(section => <ProductSection key={section.source} {...section} />)}
    {viewed.length > 0 && <section className="showcase-section"><div className="showcase-heading"><div><h2>Recently Viewed</h2><p>Products you have explored</p></div></div>
      <div className="showcase-grid">{viewed.slice(0, 6).map(product => <ProductCard key={product.slug} product={product} showcase />)}</div></section>}
    <Newsletter />
  </div>;
}
