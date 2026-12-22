import { useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Grid2X2, List, SlidersHorizontal } from 'lucide-react';
import { useCatalog } from '../hooks/useCatalog';
import ProductCard from '../components/ProductCard';
import PageMetadata from '../components/PageMetadata';

export default function Catalog() {
  const [params, setParams] = useSearchParams();
  const [view, setView] = useState('grid');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const categories = useCatalog('/categories');
  const brands = useCatalog('/brands');
  const { data, loading, error } = useCatalog('/products', params.toString());
  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    if (key === 'category') next.delete('spec');
    if (key !== 'page') next.delete('page');
    setParams(next);
  }
  const category = categories.data?.find(item => item.slug === params.get('category'));
  let specs = {};
  try { specs = JSON.parse(params.get('spec') || '{}') || {}; } catch { /* Ignore an incomplete filter URL. */ }
  function updateSpec(key, value) {
    const next = { ...specs };
    if (value) next[key] = value; else delete next[key];
    update('spec', Object.keys(next).length ? JSON.stringify(next) : '');
  }
  function priceSubmit(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const next = new URLSearchParams(params);
    for (const key of ['minPrice', 'maxPrice']) {
      if (values.get(key)) next.set(key, values.get(key)); else next.delete(key);
    }
    next.delete('page'); setParams(next);
  }
  return <div className="container page">
    <PageMetadata title={category?.name || 'Product Catalog'} description="Browse and filter the Techorion technology catalog." />
    <div className="breadcrumb"><Link to="/">Home</Link> / {category?.name || 'Products'}</div>
    <div className="page-heading"><span className="eyebrow">TECHORION CATALOG</span><h1>{category?.name || (params.get('q') ? 'Search results' : 'All products')}</h1></div>
    <div className="catalog-layout">
      <aside className={'filters ' + (filtersOpen ? 'filters-open' : '')}>
        <div className="filter-title"><h3>Filters</h3><button className="plain-button" onClick={() => setParams({})}>Clear all</button></div>
        <label>Category<select value={params.get('category') || ''} onChange={e => update('category', e.target.value)}><option value="">All categories</option>{categories.data?.map(item => <option key={item.slug} value={item.slug}>{item.name}</option>)}</select></label>
        <label>Brand<select value={params.get('brand') || ''} onChange={e => update('brand', e.target.value)}><option value="">All brands</option>{brands.data?.sort().map(brand => <option key={brand}>{brand}</option>)}</select></label>
        {category?.attributes?.filter(attribute => attribute.options?.length > 0).map(attribute =>
          <label key={attribute.key}>{attribute.label}<select value={specs[attribute.key] || ''} onChange={e => updateSpec(attribute.key, e.target.value)}>
            <option value="">All</option>{attribute.options.map(option => <option key={option}>{option}</option>)}
          </select></label>)}
        <form onSubmit={priceSubmit} key={params.get('minPrice') + ':' + params.get('maxPrice')}>
          <h4>Price range</h4><div className="price-inputs"><input type="number" min="0" name="minPrice" placeholder="Min" defaultValue={params.get('minPrice') || ''} /><input type="number" min="0" name="maxPrice" placeholder="Max" defaultValue={params.get('maxPrice') || ''} /></div>
          <button className="outline-button" type="submit">Apply price</button>
        </form>
        <label className="check-label"><input type="checkbox" checked={params.get('inStock') === 'true'} onChange={e => update('inStock', e.target.checked ? 'true' : '')} /> In stock only</label>
        <label className="check-label"><input type="checkbox" checked={params.get('discount') === 'true'} onChange={e => update('discount', e.target.checked ? 'true' : '')} /> On discount</label>
      </aside>
      <div className="catalog-results">
        <div className="catalog-toolbar">
          <button className="outline-button filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)}><SlidersHorizontal size={16} /> Filters</button>
          <span>{loading ? 'Loading…' : (data?.total || 0) + ' products'}</span>
          <div className="toolbar-right"><select aria-label="Sort products" value={params.get('sort') || 'newest'} onChange={e => update('sort', e.target.value)}>
            <option value="newest">Newest</option><option value="popular">Popular</option><option value="price_asc">Price: low to high</option><option value="price_desc">Price: high to low</option><option value="discount">Highest discount</option>
          </select><button className={'icon-button ' + (view === 'grid' ? 'selected' : '')} onClick={() => setView('grid')} aria-label="Grid view"><Grid2X2 size={18} /></button><button className={'icon-button ' + (view === 'list' ? 'selected' : '')} onClick={() => setView('list')} aria-label="List view"><List size={18} /></button></div>
        </div>
        {loading ? <div className="product-grid">{Array.from({ length: 4 }, (_, i) => <div className="skeleton" key={i} />)}</div>
          : error ? <p className="notice">{error}</p>
          : !data.items.length ? <p className="notice">No products match these filters. Try clearing them.</p>
          : <div className={view === 'grid' ? 'product-grid' : 'product-list'}>{data.items.map(product => <ProductCard key={product.slug} product={product} />)}</div>}
        {data?.pages > 1 && <div className="pagination"><button className="outline-button" disabled={data.page <= 1} onClick={() => update('page', String(data.page - 1))}>Previous</button><span>Page {data.page} of {data.pages}</span><button className="outline-button" disabled={data.page >= data.pages} onClick={() => update('page', String(data.page + 1))}>Next</button></div>}
      </div>
    </div>
  </div>;
}
