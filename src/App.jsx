```jsx
import "./App.css";
import Kitchen from "./Kitchen.jsx";

function App() {
  return (
    <div className="kitchen-app">

      <header className="kitchen-header">
        <div>
          <h1>🍳 Kitchen</h1>
          <p>Good afternoon, Chef!</p>
        </div>

        <div className="chef-status">
          🟢 Kitchen Open
        </div>
      </header>

      <main className="kitchen-content">

        <div className="kitchen-title">
          <h2>Today's Orders</h2>
          <span>3 Pending</span>
        </div>

        <div className="order-list">

          <div className="kitchen-order">
            <div>
              <h3>Order #001</h3>
              <p>Chicken Mo:Mo × 2</p>
              <p>Chicken Biryani × 1</p>
            </div>

            <button>Start Cooking</button>
          </div>

          <div className="kitchen-order">
            <div>
              <h3>Order #002</h3>
              <p>Chicken Chowmein × 1</p>
              <p>French Fries × 1</p>
            </div>

            <button>Start Cooking</button>
          </div>

          <div className="kitchen-order">
            <div>
              <h3>Order #003</h3>
              <p>Veg Thali × 2</p>
            </div>

            <button>Start Cooking</button>
          </div>

        </div>

      </main>

    </div>
  );
}

export default App;
```
