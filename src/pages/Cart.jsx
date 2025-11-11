import React from 'react';

const Cart = ({ cartItems, removeFromCart }) => (
  <div className="cart">
    <h1>Your Cart</h1>
    {cartItems.length === 0 ? <p>Cart is empty.</p> : (
      cartItems.map((item, index) => (
        <div key={index} className="cart-item">
          <h3>{item.name}</h3>
          <p>${item.price}</p>
          <button onClick={() => removeFromCart(index)}>Remove</button>
        </div>
      ))
    )}
  </div>
);

export default Cart;