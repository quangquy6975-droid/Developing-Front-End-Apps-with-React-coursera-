import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import { plantImage } from './plantImage';

const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { name: 'Snake Plant', cost: 15, description: 'Removes toxins and thrives on neglect.', image: plantImage('#2f7d4f', '#c86f4d') },
      { name: 'Spider Plant', cost: 12, description: 'Fast-growing and great in hanging baskets.', image: plantImage('#4fa66a', '#d9a66a') },
      { name: 'Peace Lily', cost: 18, description: 'White blooms and excellent at cleaning air.', image: plantImage('#2a6e49', '#8a9ba8') },
      { name: 'Boston Fern', cost: 20, description: 'Lush fronds that add humidity to a room.', image: plantImage('#3f9a5a', '#b5734e') },
      { name: 'Rubber Plant', cost: 17, description: 'Glossy leaves and a bold, upright shape.', image: plantImage('#1f5a3b', '#cf8a5a') },
      { name: 'Aloe Vera', cost: 14, description: 'A gel-filled succulent that also purifies air.', image: plantImage('#6fb88a', '#a8734f') },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { name: 'Lavender', cost: 20, description: 'Calming scent that helps you unwind.', image: plantImage('#7c6fb0', '#c98f6a') },
      { name: 'Jasmine', cost: 18, description: 'Sweet-smelling white flowers in the evening.', image: plantImage('#3c8f5c', '#e0b98a') },
      { name: 'Rosemary', cost: 15, description: 'Fragrant herb you can cook with.', image: plantImage('#4a8a5e', '#b0603f') },
      { name: 'Mint', cost: 12, description: 'Fresh, cooling aroma and easy to grow.', image: plantImage('#57b36e', '#9fb0a3') },
      { name: 'Lemon Balm', cost: 14, description: 'Citrus scent that repels mosquitoes.', image: plantImage('#8fc25a', '#c07c55') },
      { name: 'Basil', cost: 10, description: 'Sweet herb for the kitchen windowsill.', image: plantImage('#3f9b4a', '#d4a373') },
    ],
  },
  {
    category: 'Low Light Plants',
    plants: [
      { name: 'ZZ Plant', cost: 25, description: 'Almost indestructible, even in dim rooms.', image: plantImage('#14513a', '#8c7ab0') },
      { name: 'Pothos', cost: 10, description: 'Trailing vines that tolerate shade.', image: plantImage('#5aa86a', '#c9885c') },
      { name: 'Cast Iron Plant', cost: 22, description: 'Tough leaves that handle low light and drought.', image: plantImage('#1d5c3c', '#a1887f') },
      { name: 'Chinese Evergreen', cost: 19, description: 'Patterned leaves that love indirect light.', image: plantImage('#2f8a62', '#d98e73') },
      { name: 'Philodendron', cost: 16, description: 'Heart-shaped leaves for shady corners.', image: plantImage('#3a9a58', '#b86f50') },
      { name: 'Dracaena', cost: 21, description: 'Tall, architectural and happy in low light.', image: plantImage('#2b7a54', '#7f9bb3') },
    ],
  },
];

export function Navbar({ view, onNavigate }) {
  const items = useSelector((state) => state.cart.items);
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="navbar-brand">Paradise Nursery</div>
      <div className="navbar-links">
        <button className={view === 'landing' ? 'active' : ''} onClick={() => onNavigate('landing')}>
          Home
        </button>
        <button className={view === 'plants' ? 'active' : ''} onClick={() => onNavigate('plants')}>
          Plants
        </button>
        <button
          className={`cart-icon ${view === 'cart' ? 'active' : ''}`}
          onClick={() => onNavigate('cart')}
          aria-label={`Cart, ${totalQuantity} items`}
        >
          <svg viewBox="0 0 256 256" fill="none" aria-hidden="true">
            <path d="M24 40h32l28 128h128l20-88H72" stroke="currentColor" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="100" cy="212" r="14" fill="currentColor" />
            <circle cx="192" cy="212" r="14" fill="currentColor" />
          </svg>
          <span className="cart-count">{totalQuantity}</span>
        </button>
      </div>
    </nav>
  );
}

function ProductList({ view, onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem({ name: plant.name, image: plant.image, cost: plant.cost }));
  };

  return (
    <div>
      <Navbar view={view} onNavigate={onNavigate} />
      <main className="page">
        {plantsArray.map((group) => (
          <section key={group.category}>
            <h2 className="category-title">{group.category}</h2>
            <div className="product-grid">
              {group.plants.map((plant) => (
                <article className="product-card" key={plant.name}>
                  <img src={plant.image} alt={plant.name} />
                  <div className="product-info">
                    <div className="product-name">{plant.name}</div>
                    <div className="product-desc">{plant.description}</div>
                    <div className="product-price">${plant.cost}</div>
                    <button
                      className="add-to-cart-button"
                      disabled={isInCart(plant.name)}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {isInCart(plant.name) ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default ProductList;
