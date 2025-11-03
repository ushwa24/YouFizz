import { useState } from 'react';
import { productCategories } from '../data/products';
import { useCart } from '../hooks/useCart';
import './ProductsPage.css';

const ProductsPage = () => {
  const { addToCart } = useCart();
  const [addedProduct, setAddedProduct] = useState<string | null>(null);

  const handleAddToCart = async (productId: string, productName: string, price: number) => {
    await addToCart(productId, productName, 1, price);
    setAddedProduct(productId);
    setTimeout(() => setAddedProduct(null), 2000);
  };

  return (
    <div className="products-page">
      <div className="products-header">
        <h1>Our Products</h1>
        <p>Explore our wide selection of carbonated beverages</p>
      </div>

      <div className="categories-container">
        {productCategories.map((category) => (
          <section key={category.id} className="category-section">
            <h2 className="category-title">
              <span className="category-emoji">{category.emoji}</span>
              {category.name}
            </h2>

            <div className="products-grid">
              {category.products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image-placeholder">
                    <span>{category.emoji}</span>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-size">{product.size}</p>
                    <p className="product-price">₱ {product.price.toLocaleString()}</p>
                    <button
                      className={`add-to-cart-btn ${addedProduct === product.id ? 'added' : ''}`}
                      onClick={() => handleAddToCart(product.id, product.name, product.price)}
                    >
                      {addedProduct === product.id ? '✓ Added' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
