import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { Navbar } from './ProductList';

function CartItem({ view, onNavigate }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const itemTotal = (item) => item.cost * item.quantity;
  const totalAmount = items.reduce((sum, item) => sum + itemTotal(item), 0);

  const handleIncrement = (item) =>
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));

  const handleDecrement = (item) =>
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));

  const handleRemove = (item) => dispatch(removeItem(item.name));

  const handleCheckout = () => alert('Coming Soon');

  return (
    <div>
      <Navbar view={view} onNavigate={onNavigate} />
      <main className="page">
        <div className="cart-summary">
          <h2>Shopping Cart</h2>
          <div className="cart-total">Total Cart Amount: ${totalAmount}</div>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">Your cart is empty. Add a plant to get started.</div>
        ) : (
          items.map((item) => (
            <div className="cart-item" key={item.name}>
              <img src={item.image} alt={item.name} />
              <div>
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-unit">Unit price: ${item.cost}</div>
              </div>
              <div className="quantity-controls">
                <button onClick={() => handleDecrement(item)} aria-label={`Decrease ${item.name} quantity`}>
                  -
                </button>
                <span className="quantity-value">{item.quantity}</span>
                <button onClick={() => handleIncrement(item)} aria-label={`Increase ${item.name} quantity`}>
                  +
                </button>
              </div>
              <div className="cart-item-side">
                <div className="cart-item-total">Total: ${itemTotal(item)}</div>
                <button className="delete-button" onClick={() => handleRemove(item)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}

        <div className="cart-actions">
          <button className="continue-button" onClick={() => onNavigate('plants')}>
            Continue Shopping
          </button>
          <button className="checkout-button" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </main>
    </div>
  );
}

export default CartItem;
