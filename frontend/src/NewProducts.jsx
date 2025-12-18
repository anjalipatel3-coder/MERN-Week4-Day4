import { useState, useEffect } from 'react';

function NewProducts() {
  const [products, setProducts] = useState([]);

  // useEffect ka magic: Page khulte hi data layega
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>New Arrivals 🛍️</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
        
        {/* API se aaye data ko dikhana */}
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ddd', padding: '10px', width: '200px', borderRadius: '10px', background: 'white' }}>
            <img src={product.image} alt={product.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
            <h4 style={{ fontSize: '14px' }}>{product.title.slice(0, 20)}...</h4>
            <p style={{ color: 'green', fontWeight: 'bold' }}>${product.price}</p>
          </div>
        ))}
        
      </div>
    </div>
  );
}

export default NewProducts;