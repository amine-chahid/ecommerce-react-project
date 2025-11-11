import React from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => (
  <div className="home">
    <h1>Products</h1>
    <div className="product-grid">
      {products.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  </div>
);

export default Home;