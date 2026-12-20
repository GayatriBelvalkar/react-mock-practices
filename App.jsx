
import React, { useState } from "react";
import "./App.css";

const products = [
  { id: 1, name: "Nike Air Max", category: "Men", price: 2999, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600" },
  { id: 2, name: "White Sneakers", category: "Women", price: 2499, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600" },
  { id: 3, name: "Sport Running Shoes", category: "Men", price: 1999, image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600" },
  { id: 4, name: "Kids Casual Shoes", category: "Kids", price: 1499, image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600" }
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [filter, setFilter] = useState("All");
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const addTask = () => {
    if (!task.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: task, done: false }]);
    setTask("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(item =>
      item.id === id ? { ...item, done: !item.done } : item
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id));
  };

  const filteredProducts = filter === "All"
    ? products
    : products.filter(item => item.category === filter);

  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="logo">Shoe<span>Store.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#shop">Cart ({cart.length})</a>
        </div>

        <div className="todo-nav">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            placeholder="Add a task..."
          />
          <button onClick={addTask}>Add</button>
          <span>{tasks.length} Tasks</span>
        </div>
      </nav>

      {tasks.length > 0 && (
        <div className="tasks">
          {tasks.map(item => (
            <div className="task" key={item.id}>
              <span
                className={item.done ? "done" : ""}
                onClick={() => toggleTask(item.id)}
              >
                {item.done ? "✓" : "○"} {item.text}
              </span>
              <button onClick={() => deleteTask(item.id)}>×</button>
            </div>
          ))}
        </div>
      )}

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="tagline">NEW COLLECTION 2026</p>
          <h1>Step Into <span>Style.</span></h1>
          <p>Discover premium footwear designed for comfort, confidence and everyday style.</p>
          <a href="#shop" className="shop-btn">Explore Collection →</a>
        </div>

        <div className="hero-img">
          <img
            src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000"
            alt="Red sneakers"
          />
        </div>
      </section>

      <section className="features">
        <div>🚚 <strong>Free Shipping</strong><small>On orders above ₹999</small></div>
        <div>⭐ <strong>Premium Quality</strong><small>Quality you can trust</small></div>
        <div>↩️ <strong>Easy Returns</strong><small>7-day return policy</small></div>
      </section>

      <section className="shop-section" id="shop">
        <div className="heading">
          <p className="tagline">OUR COLLECTION</p>
          <h2>Popular Products</h2>
          <p>Find your perfect pair.</p>
        </div>

        <div className="filters">
          {["All", "Men", "Women", "Kids"].map(category => (
            <button
              key={category}
              className={filter === category ? "active" : ""}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <span>Popular</span>
              </div>

              <div className="product-info">
                <small>{product.category}</small>
                <h3>{product.name}</h3>
                <div className="product-bottom">
                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                  <button onClick={() => addToCart(product)}>
                    Add to Cart +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <p className="tagline">WHY CHOOSE US</p>
        <h2>Comfort Meets Confidence.</h2>
        <p>At ShoeStore, we believe every step should feel special. Explore stylish footwear for every occasion.</p>
      </section>

      <footer id="contact">
        <h2>ShoeStore.</h2>
        <p>Step into style. Walk with confidence.</p>
        <p>© 2026 ShoeStore. All rights reserved.</p>
      </footer>
    </div>
  );
}
