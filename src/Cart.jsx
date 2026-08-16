```jsx
import React from "react";
import "./Cart.css";

function Cart({ cart, setCart, onBack }) {

  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      {/* HEADER */}
      <header className="cart-page-header">

        <button
          className="back-button"
          onClick={onBack}
        >
          ←
        </button>

        <div className="cart-brand">
          <div className="cart-brand-icon">🍴</div>

          <div>
            <h2>Canteen</h2>
            <p>Good Food, Good Mood</p>
          </div>
        </div>

        <div className="cart-header-icons">
          🛒
        </div>

      </header>


      {/* CART CONTENT */}
      <main className="cart-content">

        <h1>My Cart</h1>

        {cart.length === 0 ? (

          <div className="empty-cart-page">
            <div className="empty-cart-icon">🛒</div>

            <h2>Your cart is empty</h2>

            <p>Add some delicious food from the menu.</p>

            <button
              className="back-menu-button"
              onClick={onBack}
            >
              Back to Menu
            </button>
          </div>

        ) : (

          <>

            {/* CART ITEMS */}
            <div className="cart-list">

              {cart.map((item) => (

                <div
                  className="cart-page-item"
                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-page-item-info">

                    <h3>{item.name}</h3>

                    <p className="cart-price">
                      Rs. {item.price}
                    </p>

                    <div className="cart-quantity">

                      <button
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                      >
                        −
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          increaseQuantity(item.id)
                        }
                      >
                        +
                      </button>

                    </div>

                  </div>

                  <button
                    className="remove-cart-item"
                    onClick={() =>
                      removeItem(item.id)
                    }
                  >
                    ✕
                  </button>

                </div>

              ))}

            </div>


            {/* SERVE ALL */}
            <button className="serve-all-button">
              Serve All
            </button>


            {/* TOTAL */}
            <div className="cart-total">

              <span>Total Amount :</span>

              <strong>
                Rs. {totalAmount}
              </strong>

            </div>


            {/* ORDER BUTTON */}
            <button className="order-now-button">
              Order Now
            </button>

          </>

        )}

      </main>

    </div>
  );
}

export default Cart;
```
