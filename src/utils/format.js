export function money(value) {
  return '৳ ' + new Intl.NumberFormat('en-BD', { maximumFractionDigits: 0 }).format(value || 0);
}
export function discount(product) {
  return product.regularPrice > product.sellingPrice
    ? Math.round((1 - product.sellingPrice / product.regularPrice) * 100) : 0;
}
