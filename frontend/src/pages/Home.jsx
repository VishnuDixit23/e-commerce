import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useEffect } from "react"; // useEffect is needed for the animation logic

function Home() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  // --- Dummy Data (with updated New Arrivals) ---
  const featuredProducts = [
    { id: 1, name: 'Wireless Headphones', price: 99.99, imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80', tag: 'Best Seller' },
    { id: 2, name: 'Smart Watch', price: 199.99, imageUrl: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80', tag: 'New' },
    { id: 3, name: 'Premium Leather Wallet', price: 75.00, imageUrl: 'https://images.unsplash.com/photo-1620109176813-e91290f6c795?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', tag: null },
  ];
  
  const newArrivals = [
    { id: 4, name: 'Nike Air Max Pro', price: 179.99, imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', tag: 'New' },
    { id: 5, name: 'Adidas Ultraboost', price: 159.99, imageUrl: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?auto=format&fit=crop&w=600&q=80', tag: 'New' },
    { id: 6, name: 'Puma Running Shoe', price: 129.99, imageUrl: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=600&q=80', tag: 'Limited' },
  ];
  
  const categories = [
    { name: 'Electronics', imageUrl: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?auto=format&fit=crop&w=600&q=80' },
    { name: 'Fashion', imageUrl: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=600&q=80' },
    { name: 'Home Goods', imageUrl: 'https://images.unsplash.com/photo-1556020685-ae41abfc9365?auto=format&fit=crop&w=600&q=80' },
  ];
  
  const testimonials = [
    { quote: "This is the best online store I've ever used. The quality is amazing and shipping was lightning fast!", author: "Jessica M." },
    { quote: "I'm a repeat customer for a reason. The product selection and customer service are second to none.", author: "David R." },
  ];
  
  // --- Animation Logic ---
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach(el => observer.observe(el));

    // Cleanup observer on component unmount
    return () => elements.forEach(el => observer.unobserve(el));
  }, []);


  // --- All Styles for the Page ---
  const pageStyles = `
    /* --- General & Theme --- */
    :root {
      --primary-color: #0d6efd;
      --secondary-color: #6c757d;
      --text-color: #212529;
      --light-gray: #f8f9fa;
    }
    .section-title {
      font-weight: 700;
      color: var(--text-color);
      margin-bottom: 1rem;
      position: relative;
      display: inline-block;
    }
    .section-title::after {
      content: '';
      position: absolute;
      bottom: -10px;
      left: 50%;
      transform: translateX(-50%);
      width: 60px;
      height: 4px;
      background-color: var(--primary-color);
      border-radius: 2px;
    }
    
    /* --- Animations --- */
    .animate-on-scroll {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease-out, transform 0.6s ease-out;
    }
    .animate-on-scroll.visible {
      opacity: 1;
      transform: translateY(0);
    }
    .hero-text-animation {
      animation: fadeInDown 1s ease-out;
    }
    @keyframes fadeInDown {
      from { opacity: 0; transform: translateY(-20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* --- Hero Section --- */
    .hero-section {
      background: linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80');
      background-size: cover;
      background-position: center;
      min-height: 80vh;
      display: flex;
      align-items: center;
      color: white;
    }
    .hero-section .btn-primary {
      transition: all 0.3s ease;
      padding: 12px 30px;
      font-weight: 600;
    }
    .hero-section .btn-primary:hover {
      transform: translateY(-3px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    }

    /* --- Trust Badges --- */
    .trust-badges { background-color: var(--light-gray); }
    .badge-item { text-align: center; }
    .badge-item i { font-size: 2.5rem; color: var(--primary-color); }
    
    /* --- Product Card --- */
    .product-card {
      border: none;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0,0,0,0.05);
      transition: all 0.3s ease;
      position: relative;
    }
    .product-card:hover {
      transform: translateY(-10px);
      box-shadow: 0 15px 30px rgba(0,0,0,0.1);
    }
    .product-image-container { position: relative; overflow: hidden; }
    .product-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.4);
      display: flex;
      justify-content: center;
      align-items: center;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    .product-card:hover .product-overlay { opacity: 1; }
    .product-tag {
      position: absolute;
      top: 15px;
      left: 15px;
      background-color: var(--primary-color);
      color: white;
      padding: 5px 12px;
      border-radius: 50px;
      font-size: 0.8rem;
      font-weight: 600;
    }
    
    /* --- Category Card --- */
    .category-card {
      position: relative;
      overflow: hidden;
      border-radius: 15px;
      box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    }
    .category-card img { transition: transform 0.4s ease; }
    .category-card:hover img { transform: scale(1.1); }
    .category-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
      display: flex;
      align-items: flex-end;
      padding: 20px;
    }
    .category-overlay h4 { color: white; font-weight: 700; }
    
    /* --- Testimonials --- */
    .testimonial-card {
      background-color: var(--light-gray);
      border-left: 5px solid var(--primary-color);
    }
    .testimonial-card i {
      font-size: 2rem;
      color: var(--primary-color);
      opacity: 0.5;
    }
  `;

  return (
    <div>
      <style>{pageStyles}</style>

      {/* --- Hero Section --- */}
      <section className="hero-section text-center">
        <div className="container hero-text-animation">
          <h1 className="display-3 fw-bold">Style Meets Perfection</h1>
          <p className="lead my-4 col-lg-8 mx-auto">
            {isAuthenticated
              ? `Welcome back, ${user.name}! Discover curated collections designed for the modern trendsetter.`
              : 'Discover curated collections designed for the modern trendsetter. Unbeatable quality, undeniable style.'
            }
          </p>
          <Link className="btn btn-primary btn-lg" to="/products">
            Explore Collections
          </Link>
        </div>
      </section>

      {/* --- Trust Badges --- */}
      <section className="trust-badges py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-3 mb-md-0 badge-item animate-on-scroll">
              <i className="bi bi-truck"></i>
              <h6 className="mt-2 fw-bold">Free & Fast Shipping</h6>
            </div>
            <div className="col-md-4 mb-3 mb-md-0 badge-item animate-on-scroll" style={{transitionDelay: '100ms'}}>
              <i className="bi bi-shield-check"></i>
              <h6 className="mt-2 fw-bold">Secure Payments</h6>
            </div>
            <div className="col-md-4 badge-item animate-on-scroll" style={{transitionDelay: '200ms'}}>
              <i className="bi bi-box-seam"></i>
              <h6 className="mt-2 fw-bold">30-Day Easy Returns</h6>
            </div>
          </div>
        </div>
      </section>
      
      {/* --- Featured Products Section --- */}
      <section className="container my-5 py-5">
        <div className="text-center animate-on-scroll">
            <h2 className="section-title">Featured Products</h2>
        </div>
        <div className="row mt-5">
          {featuredProducts.map((product, index) => (
            <div key={product.id} className="col-lg-4 col-md-6 mb-4 animate-on-scroll" style={{transitionDelay: `${index * 100}ms`}}>
              <div className="card h-100 product-card">
                {product.tag && <div className="product-tag">{product.tag}</div>}
                <div className="product-image-container">
                    <img src={product.imageUrl} className="card-img-top" alt={product.name} style={{ height: '300px', objectFit: 'cover' }} />
                    <div className="product-overlay">
                        <button className="btn btn-light">Add to Cart</button>
                    </div>
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title fw-semibold">{product.name}</h5>
                  <p className="card-text fw-bold fs-5 text-primary mb-3">${product.price}</p>
                  <Link to={`/products/${product.id}`} className="btn btn-outline-dark">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* --- Categories Section --- */}
      <section className="container my-5 py-5">
        <div className="text-center animate-on-scroll">
            <h2 className="section-title">Shop by Category</h2>
        </div>
        <div className="row mt-5 g-4">
          {categories.map((cat, index) => (
            <div key={cat.name} className="col-md-4 animate-on-scroll" style={{transitionDelay: `${index * 100}ms`}}>
                <div className="card category-card text-white">
                    <img src={cat.imageUrl} className="card-img" alt={cat.name} style={{ height: '350px', objectFit: 'cover' }} />
                    <div className="category-overlay">
                        <h4>{cat.name}</h4>
                    </div>
                </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* --- New Arrivals Section --- */}
      <section className="container my-5 py-5">
        <div className="text-center animate-on-scroll">
            <h2 className="section-title">New Arrivals</h2>
        </div>
        <div className="row mt-5">
          {newArrivals.map((product, index) => (
            <div key={product.id} className="col-lg-4 col-md-6 mb-4 animate-on-scroll" style={{transitionDelay: `${index * 100}ms`}}>
              <div className="card h-100 product-card">
                {product.tag && <div className="product-tag">{product.tag}</div>}
                 <div className="product-image-container">
                    <img src={product.imageUrl} className="card-img-top" alt={product.name} style={{ height: '300px', objectFit: 'cover' }} />
                    <div className="product-overlay">
                        <button className="btn btn-light">Add to Cart</button>
                    </div>
                </div>
                <div className="card-body text-center">
                  <h5 className="card-title fw-semibold">{product.name}</h5>
                  <p className="card-text fw-bold fs-5 text-primary mb-3">${product.price}</p>
                  <Link to={`/products/${product.id}`} className="btn btn-outline-dark">View Details</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container">
            <div className="text-center animate-on-scroll">
                <h2 className="section-title">What Our Customers Say</h2>
            </div>
            <div className="row mt-5">
                {testimonials.map((testimonial, index) => (
                    <div key={index} className="col-md-6 mb-4 animate-on-scroll" style={{transitionDelay: `${index * 100}ms`}}>
                        <div className="card testimonial-card border-0 p-4 h-100">
                            <div className="card-body">
                                <i className="bi bi-quote"></i>
                                <p className="lead my-3">"{testimonial.quote}"</p>
                                <footer className="blockquote-footer text-end fw-bold">{testimonial.author}</footer>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </section>

    </div>
  );
}

export default Home;