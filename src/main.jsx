import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { ShoppingProvider } from './context/ShoppingContext';
import StoreLayout from './layouts/StoreLayout';
import Home from './pages/Home';
import './styles.css';
import './storefront.css';

const Catalog = lazy(() => import('./pages/Catalog'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const ShoppingList = lazy(() => import('./pages/ShoppingList'));
const PCBuilder = lazy(() => import('./pages/PCBuilder'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Articles = lazy(() => import('./pages/Articles').then(module => ({ default: module.Articles })));
const ArticleDetail = lazy(() => import('./pages/Articles').then(module => ({ default: module.ArticleDetail })));

createRoot(document.getElementById('root')).render(
  <BrowserRouter><ShoppingProvider><Suspense fallback={<p className="container notice">Loading page…</p>}><Routes>
    <Route element={<StoreLayout />}>
      <Route index element={<Home />} />
      <Route path="products" element={<Catalog />} />
      <Route path="product/:slug" element={<ProductDetail />} />
      <Route path="cart" element={<ShoppingList kind="cart" />} />
      <Route path="wishlist" element={<ShoppingList kind="wishlist" />} />
      <Route path="compare" element={<ShoppingList kind="compare" />} />
      <Route path="pc-builder" element={<PCBuilder />} />
      <Route path="checkout" element={<Checkout />} />
      <Route path="articles" element={<Articles />} />
      <Route path="articles/:slug" element={<ArticleDetail />} />
      <Route path="*" element={<p className="container notice">Page not found.</p>} />
    </Route>
  </Routes></Suspense></ShoppingProvider></BrowserRouter>
);
