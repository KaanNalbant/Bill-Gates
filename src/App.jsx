import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, TrendingDown, TrendingUp, RefreshCw } from 'lucide-react';
import './App.css';
import billGatesImg from './assets/bill_gates.png';
import mansionImg from './assets/mansion.png';
import supercarImg from './assets/supercar.png';

const INITIAL_BALANCE = 100000000000;

const products = [
  { id: 1, name: 'Big Mac', price: 2, emoji: '🍔' },
  { id: 2, name: 'Flip Flops', price: 3, emoji: '🩴' },
  { id: 3, name: 'Coca-Cola Pack', price: 5, emoji: '🥤' },
  { id: 4, name: 'Movie Ticket', price: 12, emoji: '🎟️' },
  { id: 5, name: 'Book', price: 15, emoji: '📖' },
  { id: 6, name: 'Lobster Dinner', price: 45, emoji: '🦞' },
  { id: 7, name: 'Video Game', price: 60, emoji: '🎮' },
  { id: 8, name: 'Amazon Echo', price: 99, emoji: '🔊' },
  { id: 9, name: 'Year of Netflix', price: 100, emoji: '📺' },
  { id: 10, name: 'Airpods', price: 199, emoji: '🎧' },
  { id: 11, name: 'Gaming Console', price: 299, emoji: '🕹️' },
  { id: 12, name: 'Drone', price: 350, emoji: '🚁' },
  { id: 13, name: 'Smartphone', price: 699, emoji: '📱' },
  { id: 14, name: 'Bike', price: 800, emoji: '🚲' },
  { id: 15, name: 'Kitten', price: 1500, emoji: '🐈' },
  { id: 16, name: 'Horse', price: 2500, emoji: '🐎' },
  { id: 17, name: 'Acre of Farmland', price: 3000, emoji: '🚜' },
  { id: 18, name: 'Designer Handbag', price: 5500, emoji: '👜' },
  { id: 19, name: 'Luxury Wine', price: 7000, emoji: '🍷' },
  { id: 20, name: 'Diamond Ring', price: 10000, emoji: '💍' },
  { id: 21, name: 'Rolex', price: 15000, emoji: '⌚' },
  { id: 22, name: 'Ford F-150', price: 30000, emoji: '🛻' },
  { id: 23, name: 'Tesla', price: 75000, emoji: '⚡' },
  { id: 24, name: 'Ferrari', price: 250000, image: supercarImg },
  { id: 25, name: 'Single Family Home', price: 300000, emoji: '🏡' },
  { id: 26, name: 'Gold Bar', price: 700000, emoji: '🍫' },
  { id: 27, name: 'McDonald\'s Franchise', price: 1500000, emoji: '🍟' },
  { id: 28, name: 'Superbowl Ad', price: 5250000, emoji: '🏈' },
  { id: 29, name: 'Yacht', price: 7500000, emoji: '🛥️' },
  { id: 30, name: 'M1 Abrams', price: 8000000, emoji: '🔫' },
  { id: 31, name: 'Formula 1 Car', price: 15000000, emoji: '🏎️' },
  { id: 32, name: 'Apache Helicopter', price: 31000000, emoji: '⚔️' },
  { id: 33, name: 'Mansion', price: 45000000, image: mansionImg },
  { id: 34, name: 'Make a Movie', price: 100000000, emoji: '🎬' },
  { id: 35, name: 'Boeing 747', price: 148000000, emoji: '✈️' },
  { id: 36, name: 'Mona Lisa', price: 780000000, emoji: '🖼️' },
  { id: 37, name: 'Skyscraper', price: 850000000, emoji: '🏙️' },
  { id: 38, name: 'Cruise Ship', price: 930000000, emoji: '🚢' },
  { id: 39, name: 'NBA Team', price: 2120000000, emoji: '🏀' },
];

function App() {
  const [quantities, setQuantities] = useState({});

  const totalSpent = useMemo(() => {
    return products.reduce((acc, product) => {
      const quantity = quantities[product.id] || 0;
      return acc + (product.price * quantity);
    }, 0);
  }, [quantities]);

  const balance = INITIAL_BALANCE - totalSpent;

  const handleBuy = (productId) => {
    const product = products.find(p => p.id === productId);
    if (balance >= product.price) {
      setQuantities(prev => ({
        ...prev,
        [productId]: (prev[productId] || 0) + 1
      }));
    }
  };

  const handleSell = (productId) => {
    if (quantities[productId] > 0) {
      setQuantities(prev => ({
        ...prev,
        [productId]: prev[productId] - 1
      }));
    }
  };

  const handleInputChange = (productId, val) => {
    const newVal = parseInt(val);
    if (isNaN(newVal) || newVal < 0) {
      setQuantities(prev => ({ ...prev, [productId]: 0 }));
      return;
    }

    const currentQtyWithoutThis = Object.keys(quantities).reduce((acc, id) => {
      if (parseInt(id) === productId) return acc;
      const p = products.find(prod => prod.id === parseInt(id));
      return acc + (p.price * quantities[id]);
    }, 0);

    const product = products.find(p => p.id === productId);
    const maxAffordable = Math.floor((INITIAL_BALANCE - currentQtyWithoutThis) / product.price);

    setQuantities(prev => ({
      ...prev,
      [productId]: Math.min(newVal, maxAffordable)
    }));
  };

  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  });

  const cartItems = products
    .filter(p => quantities[p.id] > 0)
    .map(p => ({ ...p, quantity: quantities[p.id] }));

  return (
    <div className="app">
      <header className="title">
        <div className="profile-container">
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={billGatesImg}
            alt="Bill Gates"
            className="profile-img"
          />
          <motion.span
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            Spend Bill Gates' Money
          </motion.span>
        </div>
      </header>

      <motion.div
        className="balance-bar"
        animate={{
          scale: [1, 1.02, 1],
          transition: { duration: 0.2 }
        }}
        key={balance}
      >
        {formatter.format(balance)}
      </motion.div>

      <main className="container">
        <div className="products-grid">
          {products.map(product => {
            const qty = quantities[product.id] || 0;
            const canBuy = balance >= product.price;
            const canSell = qty > 0;

            return (
              <motion.div
                layout
                key={product.id}
                className="product-card"
                whileHover={{ y: -5 }}
              >
                {product.image ? (
                  <img src={product.image} alt={product.name} className="product-img" />
                ) : (
                  <div className="product-emoji">{product.emoji}</div>
                )}
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{formatter.format(product.price)}</p>
                <div className="product-controls">
                  <button
                    className="btn btn-sell"
                    disabled={!canSell}
                    onClick={() => handleSell(product.id)}
                  >
                    Sell
                  </button>
                  <input
                    type="number"
                    className="quantity-input"
                    value={qty === 0 ? '0' : qty}
                    onChange={(e) => handleInputChange(product.id, e.target.value)}
                  />
                  <button
                    className="btn btn-buy"
                    disabled={!canBuy}
                    onClick={() => handleBuy(product.id)}
                  >
                    Buy
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>

        <AnimatePresence>
          {cartItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="receipt-card"
            >
              <h2 className="receipt-title">Your Receipt</h2>
              <div className="receipt-list">
                {cartItems.map(item => (
                  <div key={item.id} className="receipt-item">
                    <span>{item.name} x{item.quantity}</span>
                    <span className="receipt-item-total">{formatter.format(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="receipt-divider" />
              <div className="receipt-total">
                <span>TOTAL</span>
                <span className="receipt-total-value">{formatter.format(totalSpent)}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer style={{ textAlign: 'center', padding: '40px', color: '#7f8c8d' }}>
        Made with ❤️ for Bill Gates
      </footer>
    </div>
  );
}

export default App;
