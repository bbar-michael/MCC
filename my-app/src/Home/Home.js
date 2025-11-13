import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Home.css";

export const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const PRODUCTS = [
    { 
      id: 1, 
      name: "Classic MCCN Tee", 
      price: 25, 
      img: "https://picsum.photos/seed/1/800/800",
      description: "Premium cotton t-shirt featuring the iconic MCCN logo. Soft, breathable fabric perfect for everyday wear.",
      hasVariants: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Navy", "Black", "White", "Gray"]
    },
    { 
      id: 2, 
      name: "Mongolian Pride Shirt", 
      price: 28, 
      img: "https://picsum.photos/seed/2/800/800",
      description: "Show your heritage with pride. Features traditional patterns with a modern twist. Made from sustainable materials.",
      hasVariants: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Red", "Blue", "Green"]
    },
    { 
      id: 3, 
      name: "Nomad Spirit Hoodie", 
      price: 45, 
      img: "https://picsum.photos/seed/3/800/800",
      description: "Cozy hoodie inspired by the nomadic lifestyle. Fleece-lined for maximum comfort in any weather.",
      hasVariants: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Charcoal", "Navy", "Forest Green"]
    },
    { 
      id: 4, 
      name: "MCCN Logo Cap", 
      price: 18, 
      img: "https://picsum.photos/seed/4/800/800",
      description: "Adjustable baseball cap with embroidered MCCN logo. One size fits most.",
      hasVariants: false
    },
    { 
      id: 5, 
      name: "Heritage Crewneck", 
      price: 38, 
      img: "https://picsum.photos/seed/5/800/800",
      description: "Vintage-inspired crewneck sweatshirt. Heavy-duty fabric that gets softer with every wash.",
      hasVariants: true,
      sizes: ["S", "M", "L", "XL", "XXL"],
      colors: ["Burgundy", "Olive", "Black"]
    },
    { 
      id: 6, 
      name: "Steppe Runner Tee", 
      price: 22, 
      img: "https://picsum.photos/seed/6/800/800",
      description: "Lightweight athletic tee perfect for active lifestyles. Moisture-wicking fabric keeps you cool.",
      hasVariants: true,
      sizes: ["S", "M", "L", "XL"],
      colors: ["Gray", "Navy", "Black"]
    }
  ];

  const initialCart = location.state?.cart ?? [];
  const [cart, setCart] = useState(initialCart);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [addedItems, setAddedItems] = useState(new Set());
  const [index, setIndex] = useState(0);

  const next = () => setIndex(i => (i + 1) % PRODUCTS.length);
  const prev = () => setIndex(i => (i - 1 + PRODUCTS.length) % PRODUCTS.length);

  function showAddedFeedback(productId) {
    setAddedItems(prev => new Set([...prev, productId]));
    setTimeout(() => {
      setAddedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(productId);
        return newSet;
      });
    }, 2000);
  }

  function addToCart(product, size = null, color = null) {
    const cartKey = `${product.id}-${size || 'default'}-${color || 'default'}`;
    
    setCart(prev => {
      const found = prev.find(p => 
        p.id === product.id && 
        p.selectedSize === size && 
        p.selectedColor === color
      );
      
      if (found) {
        return prev.map(p => 
          p.id === product.id && 
          p.selectedSize === size && 
          p.selectedColor === color
            ? { ...p, qty: (p.qty || 1) + 1 }
            : p
        );
      }
      
      return [...prev, { 
        ...product, 
        qty: 1, 
        selectedSize: size, 
        selectedColor: color,
        cartKey 
      }];
    });

    showAddedFeedback(product.id);
  }

  function openProductDetail(product) {
    setSelectedProduct(product);
    if (product.hasVariants) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
    }
  }

  function closeModal() {
    setSelectedProduct(null);
    setSelectedSize("");
    setSelectedColor("");
  }

  function addFromModal() {
    if (selectedProduct.hasVariants && (!selectedSize || !selectedColor)) {
      return;
    }
    addToCart(
      selectedProduct, 
      selectedProduct.hasVariants ? selectedSize : null,
      selectedProduct.hasVariants ? selectedColor : null
    );
    closeModal();
  }

  function addFeaturedToCart() {
    const product = PRODUCTS[index];
    if (product.hasVariants) {
      openProductDetail(product);
    } else {
      addToCart(product);
    }
  }

  function openCart() {
    navigate("/merchandise", { state: { cart } });
  }

  const count = cart.reduce((s, i) => s + (i.qty || 0), 0);

  return (
    <div className="home">
      <button className="cart-btn" onClick={openCart}>
        🛒 {count > 0 && <span className="badge">{count}</span>}
      </button>

      <div className="container">
        <section className="featured-section">
          <div className="featured-grid">
            <div className="carousel-container">
              <div 
                className="carousel-slider"
                style={{ transform: `translateX(-${index * 100}%)` }}
              >
                {PRODUCTS.map(p => (
                  <img 
                    key={p.id} 
                    src={p.img} 
                    alt={p.name}
                    className="carousel-img"
                  />
                ))}
              </div>
              
              <button onClick={prev} className="carousel-btn carousel-btn-left">‹</button>
              <button onClick={next} className="carousel-btn carousel-btn-right">›</button>

              <div className="carousel-dots">
                {PRODUCTS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`dot ${i === index ? 'dot-active' : ''}`}
                  />
                ))}
              </div>
            </div>

            <div className="featured-info">
              <h1 className="main-title">MCCN Merchandise</h1>
              <p className="main-desc">
                Premium Mongolian-inspired apparel. Show your heritage with style. 
                Each piece is crafted with care and designed for comfort.
              </p>
              <div className="btn-group">
                <button onClick={addFeaturedToCart} className="btn-primary">
                  Add Featured
                </button>
                <button onClick={openCart} className="btn-secondary">
                  Cart ({count})
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="shop-section">
          <h2 className="section-title">Shop All</h2>
          <div className="product-grid">
            {PRODUCTS.map(p => (
              <div key={p.id} className="product-card">
                <div 
                  className="product-img-container"
                  onClick={() => openProductDetail(p)}
                >
                  <img src={p.img} alt={p.name} className="product-img" />
                  <div className="img-overlay">
                    <p className="overlay-text">Click for details</p>
                  </div>
                </div>
                
                <div className="product-body">
                  <h3 className="product-name">{p.name}</h3>
                  <p className="product-desc">{p.description}</p>
                  <div className="product-footer">
                    <span className="product-price">${p.price}</span>
                    <button 
                      onClick={() => {
                        if (p.hasVariants) {
                          openProductDetail(p);
                        } else {
                          addToCart(p);
                        }
                      }}
                      className={`btn-add ${addedItems.has(p.id) ? 'btn-added' : ''}`}
                    >
                      {addedItems.has(p.id) ? '✓ Added!' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {selectedProduct && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">{selectedProduct.name}</h2>
              <button onClick={closeModal} className="modal-close">×</button>
            </div>

            <div className="modal-body">
              <div className="modal-img-container">
                <img 
                  src={selectedProduct.img} 
                  alt={selectedProduct.name}
                  className="modal-img"
                />
              </div>

              <div className="modal-details">
                <p className="modal-desc">{selectedProduct.description}</p>

                <div className="modal-price">${selectedProduct.price}</div>

                {selectedProduct.hasVariants && (
                  <>
                    {/* Size Selection */}
                    <div className="variant-group">
                      <label className="variant-label">Select Size</label>
                      <div className="variant-options">
                        {selectedProduct.sizes.map(size => (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`variant-btn ${selectedSize === size ? 'variant-btn-active' : ''}`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Color Selection */}
                    <div className="variant-group">
                      <label className="variant-label">Select Color</label>
                      <div className="variant-options">
                        {selectedProduct.colors.map(color => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`variant-btn ${selectedColor === color ? 'variant-btn-active' : ''}`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                <button
                  onClick={addFromModal}
                  disabled={selectedProduct.hasVariants && (!selectedSize || !selectedColor)}
                  className="btn-modal-add"
                >
                  Add to Cart
                </button>

                {selectedProduct.hasVariants && (!selectedSize || !selectedColor) && (
                  <p className="error-text">Please select both size and color</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};