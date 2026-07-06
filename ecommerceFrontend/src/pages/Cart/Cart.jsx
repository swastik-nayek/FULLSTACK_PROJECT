import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from "react-redux";
import { decreaseQuantity, increaseQuantity, removeFromCart } from "../../features/cart/cartSlice";

function Cart() {
  const cartItems = useSelector((state) => state.cart.items)
  const totalPrice = cartItems.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
  const dispatch = useDispatch();
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>
      <h2 className="text-2xl font-bold mt-8">
        Total: ₹{totalPrice}
      </h2>

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="border rounded-lg p-4 flex justify-between items-center mb-4"
        >
          <div>
            <h2 className="font-semibold">{item.title}</h2>
            <p>₹{item.price}</p>
            <p>Quantity: {item.quantity}</p>
          </div>
          <button
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            Remove
          </button>
          <button
            onClick={() => dispatch(increaseQuantity(item.id))}
          >
            +
          </button>
          <button
            onClick={() => dispatch(decreaseQuantity(item.id))}
          >
            -
          </button>
        </div>
      ))}

    </div>
  );
}

export default Cart
