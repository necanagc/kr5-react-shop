export const PRODUCT_CATEGORIES = {
  mixers: 'Микшеры',
  microphones: 'Микрофоны',
  dj: 'DJ-оборудование',
  monitors: 'Студийные мониторы',
  headphones: 'Наушники'
};

export function getProductCategoryName(category) {
  return PRODUCT_CATEGORIES[category] ?? category;
}

export function getFinalPrice(product) {
  const discountPercent = product.discountPercent ?? 0;
  return product.price - Math.round(product.price * discountPercent / 100);
}

export function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} ₽`;
}

export function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery)
  );
}

export function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }

  return products.filter((product) => product.category === category);
}

export function sortProducts(products, sortType) {
  const productsCopy = [...products];

  if (sortType === 'price-asc') {
    return productsCopy.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
  }

  if (sortType === 'price-desc') {
    return productsCopy.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
  }

  if (sortType === 'title-asc') {
    return productsCopy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }

  if (sortType === 'rating-desc') {
    return productsCopy.sort((a, b) => b.rating - a.rating);
  }

  return productsCopy;
}

export function getPreparedProducts(products, query, category, sortType) {
  let result = [...products];

  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = sortProducts(result, sortType);

  return result;
}
