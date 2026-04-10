import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart, totalPrice, totalItems } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <h1 className="page-title">Your Cart</h1>
        <div className="empty-cart">
          <p>Your cart is empty!</p>
          <button className="back-btn" onClick={() => navigate("/")}>
            Go Shopping
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <h1 className="page-title">Your Cart ({totalItems} items)</h1>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.title} className="cart-item-img" />
            <div className="cart-item-info">
              <p className="cart-item-title">{item.title}</p>
              <p className="cart-item-price">
                ${item.price.toFixed(2)} x {item.quantity}
              </p>
              <p className="cart-item-subtotal">
                Subtotal: ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <p className="cart-total">Total: ${totalPrice.toFixed(2)}</p>
        <button className="checkout-btn">Checkout</button>
      </div>
    </main>
  );
}

export default Cart;
