/* Pure catalog logic (no DOM): search, category filter and sort work as one pipeline. */
const Catalog = {
  defaults: Object.freeze({ query: '', category: 'All', sort: 'featured' }),

  matchesQuery(product, query) {
    const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
    // Every typed word must appear, in any order.
    return query.toLowerCase().trim().split(/\s+/).every((word) => haystack.includes(word));
  },

  apply(products, { query, category, sort }) {
    const result = products.filter(
      (p) => (category === 'All' || p.category === category) && this.matchesQuery(p, query),
    );
    if (sort === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result.sort((a, b) => b.price - a.price);
    return result; // filter() returned a copy, so the source order is never changed
  },
};
