
import React, { useState } from "react";
import "./Menu.css";

const menuItems = [
  // BREAKFAST
  {
    id: 1,
    name: "Chicken Mo:Mo",
    category: "Breakfast",
    price: 150,
    image: "/momo.jpg",
  },
  {
    id: 2,
    name: "Aloo Paratha",
    category: "Breakfast",
    price: 100,
    image: "/aloo-paratha.jpg",
  },
  {
    id: 3,
    name: "Chana Puri",
    category: "Breakfast",
    price: 120,
    image: "/chana-puri.jpg",
  },
  {
    id: 4,
    name: "French Toast",
    category: "Breakfast",
    price: 100,
    image: "/french-toast.jpg",
  },
  {
    id: 5,
    name: "Egg Sandwich",
    category: "Breakfast",
    price: 120,
    image: "/egg-sandwich.jpg",
  },
  {
    id: 6,
    name: "Masala Omelette",
    category: "Breakfast",
    price: 90,
    image: "/omelette.jpg",
  },

  // LUNCH
  {
    id: 7,
    name: "Chicken Biryani",
    category: "Lunch",
    price: 250,
    image: "/biryani.jpg",
  },
  {
    id: 8,
    name: "Chicken Chowmein",
    category: "Lunch",
    price: 150,
    image: "/chowmein.jpg",
  },
  {
    id: 9,
    name: "Chicken Thali",
    category: "Lunch",
    price: 280,
    image: "/chicken-thali.jpg",
  },
  {
    id: 10,
    name: "Veg Thali",
    category: "Lunch",
    price: 200,
    image: "/veg-thali.jpg",
  },
  {
    id: 11,
    name: "Chicken Fried Rice",
    category: "Lunch",
    price: 180,
    image: "/fried-rice.jpg",
  },
  {
    id: 12,
    name: "Dal Bhat",
    category: "Lunch",
    price: 180,
    image: "/dal-bhat.jpg",
  },

  // SNACKS
  {
    id: 13,
    name: "Samosa",
    category: "Snacks",
    price: 40,
    image: "/samosa.jpg",
  },
  {
    id: 14,
    name: "Aloo Chop",
    category: "Snacks",
    price: 50,
    image: "/aloo-chop.jpg",
  },
  {
    id: 15,
    name: "Chicken Roll",
    category: "Snacks",
    price: 100,
    image: "/chicken-roll.jpg",
  },
  {
    id: 16,
    name: "Veg Spring Roll",
    category: "Snacks",
    price: 90,
    image: "/spring-roll.jpg",
  },
  {
    id: 17,
    name: "French Fries",
    category: "Snacks",
    price: 100,
    image: "/french-fries.jpg",
  },
  {
    id: 18,
    name: "Chicken Burger",
    category: "Snacks",
    price: 180,
    image: "/chicken-burger.jpg",
  },
  {
    id: 19,
    name: "chatpate",
    category: "Snacks",
    price: 50,
    image: "/chatpate.jpg"
  }
];

function Menu() {
  const [category, setCategory] = useState("Breakfast");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCartPage, setShowCartPage] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  // FILTER FOOD
  const filteredItems = menuItems.filter(
    (item) =>
      item.category === category &&
      item.name.toLowerCase().includes(search.toLowerCase())
  );

  // ADD ITEM TO CART
  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? {
              ...cartItem,
              quantity: cartItem.quantity + 1,
            }
            : cartItem
        );
      }

      return [
        ...prevCart,
        {
          ...item,
          quantity: 1,
        },
      ];
    });
  };

  // INCREASE QUANTITY
  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? {
            ...item,
            quantity: item.quantity + 1,
          }
          : item
      )
    );
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? {
              ...item,
              quantity: item.quantity - 1,
            }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // CART COUNT
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // CART TOTAL
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // OPEN CART
  const openCart = () => {
    setShowCart(true);
    setShowCartPage(false);
  };

  // GO TO ORDER SUMMARY
  const openOrderPage = () => {
    setShowCart(false);
    setShowCartPage(true);
  };

  // BACK TO CART
  const backToCart = () => {
    setShowCartPage(false);
    setShowCart(true);
  };

  // CLOSE ORDER PAGE
  const closeOrderPage = () => {
    setShowCartPage(false);
  };

  // PLACE ORDER
  const placeOrder = () => {
    alert("Order placed successfully!");

    setCart([]);
    setShowCartPage(false);
  };

  return (
    <div className="menu-app">

      {/* ================================
          HEADER
      ================================= */}

      <header className="top-header">

        <div className="brand">

          <div className="brand-icon">
            🍴
          </div>

          <div>
            <h2>Canteen</h2>
            <p>Good Food, Good Mood</p>
          </div>

        </div>

        <div className="header-actions">

          {/* SEARCH */}

          <div className="search-box">

            <input
              type="text"
              placeholder="Search for food..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span>⌕</span>

          </div>

          {/* CART */}

          <button
            className="cart-button"
            onClick={openCart}
          >
            🛒 Cart

            <span className="cart-badge">
              {cartCount}
            </span>

          </button>

          <div className="profile-icon">
            ●
          </div>

        </div>

      </header>


      {/* ================================
          DESKTOP SIDEBAR
      ================================= */}

      <aside className="sidebar">

        <div className="side-item">
          <span>⌂</span>
          Home
        </div>

        <div className="side-item active">
          <span>♨</span>
          Menu
        </div>

        <div
          className={showOrders ? "side-item active" : "side-item"}
          onClick={() => {
            setShowOrders(true);
            setShowCart(false);
            setShowCartPage(false);
          }}
        >
          <span>▣</span>
          Orders
        </div>

        <div className="side-item">
          <span>♡</span>
          Favorites
        </div>

        <div className="side-item">
          <span>♙</span>
          Profile
        </div>

      </aside>


      {/* ================================
          MAIN CONTENT
      ================================= */}

      <main className="menu-content">

        {/* CATEGORY BUTTONS */}

        <div className="category-buttons">

          <button
            className={
              category === "Breakfast"
                ? "category active"
                : "category"
            }
            onClick={() => {
              setCategory("Breakfast");
              setSearch("");
            }}
          >
            ☀ Breakfast
          </button>

          <button
            className={
              category === "Lunch"
                ? "category active"
                : "category"
            }
            onClick={() => {
              setCategory("Lunch");
              setSearch("");
            }}
          >
            ♨ Lunch
          </button>

          <button
            className={
              category === "Snacks"
                ? "category active"
                : "category"
            }
            onClick={() => {
              setCategory("Snacks");
              setSearch("");
            }}
          >
            ♨ Snacks
          </button>

        </div>


        {/* CATEGORY TITLE */}

        <div className="category-title">

          <h2>{category}</h2>

          <div></div>

        </div>


        {/* FOOD GRID */}

        <div className="food-grid">

          {filteredItems.length > 0 ? (

            filteredItems.map((item) => (

              <div
                className="food-card"
                key={item.id}
              >

                <div className="food-image-wrapper">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="food-image"
                  />

                </div>


                <div className="food-info">

                  <h3>
                    {item.name}
                  </h3>

                  <p className="stock">

                    <span></span>

                    Available

                  </p>


                  <div className="food-bottom">

                    <strong>
                      Rs. {item.price}
                    </strong>

                    <button
                      className="add-cart"
                      onClick={() => addToCart(item)}
                    >
                      🛒 Add to cart
                    </button>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <p className="no-food">
              No food found.
            </p>

          )}

        </div>


        {/* ================================
            CART PANEL
        ================================= */}

        {showCart && (

          <div className="cart-panel">

            <div className="cart-header">

              <h2>
                Your Cart
              </h2>

              <button
                className="close-cart"
                onClick={() => setShowCart(false)}
              >
                ✕
              </button>

            </div>


            {cart.length === 0 ? (

              <p className="empty-cart">
                Your cart is empty.
              </p>

            ) : (

              <>

                <div className="cart-items">

                  {cart.map((item) => (

                    <div
                      className="cart-item"
                      key={item.id}
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="cart-item-info">

                        <h3>
                          {item.name}
                        </h3>

                        <p>
                          Rs. {item.price}
                        </p>


                        <div className="quantity">

                          <button
                            onClick={() =>
                              decreaseQuantity(item.id)
                            }
                          >
                            -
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

                    </div>

                  ))}

                </div>


                <div className="cart-summary">

                  <h3>
                    Total Amount: Rs. {cartTotal}
                  </h3>

                  <button
                    className="order-now"
                    onClick={openOrderPage}
                  >
                    Order Now
                  </button>

                </div>

              </>

            )}

          </div>

        )}


        {/* ================================
            ORDER SUMMARY PAGE
        ================================= */}

        {showCartPage && (

          <div className="order-page">

            <div className="order-page-header">

              {/* BACK BUTTON */}

              <button
                className="back-button"
                onClick={backToCart}
              >
                ← Back
              </button>

              <h2>
                Order Summary
              </h2>

              {/* CLOSE BUTTON */}

              <button
                className="close-cart"
                onClick={closeOrderPage}
              >
                ✕
              </button>

            </div>


            {/* ORDER ITEMS */}

            <div className="order-items">

              {cart.map((item) => (

                <div
                  className="order-item"
                  key={item.id}
                >

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div>

                    <h3>
                      {item.name}
                    </h3>

                    <p>
                      Quantity: {item.quantity}
                    </p>

                    <p>
                      Rs. {item.price * item.quantity}
                    </p>

                  </div>

                </div>

              ))}

            </div>


            {/* ORDER TOTAL */}

            <div className="order-total">

              <h3>
                Total Amount: Rs. {cartTotal}
              </h3>

              <button
                className="place-order"
                onClick={placeOrder}
              >
                Place Order
              </button>

            </div>

          </div>

        )}


        {/* ================================
            CANTEEN INFORMATION
        ================================= */}

        <div className="canteen-info">

          <h3>
            🍴 Student Canteen
          </h3>

          <p>
            Fresh meals • Affordable prices • Easy ordering
          </p>

        </div>

      </main>


      {/* ================================
          MOBILE BOTTOM NAVIGATION
      ================================= */}

      <nav className="mobile-nav">

        <div className="mobile-nav-item active">

          <span>⌂</span>

          Home

        </div>

        <div className="mobile-nav-item">

          <span>▣</span>

          Orders

        </div>

        <div className="mobile-nav-item">

          <span>♡</span>

          Favorites

        </div>

        <div className="mobile-nav-item">

          <span>♙</span>

          Profile

        </div>

      </nav>

    </div>
  );
}

export default Menu;

