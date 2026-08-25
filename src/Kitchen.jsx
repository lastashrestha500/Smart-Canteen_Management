
import React, { useState } from "react";
import "./Kitchen.css";
import {
  FaTachometerAlt,
  FaClipboardList,
  FaUtensils,
  FaBox,
  FaChartBar,
  FaUser,
  FaSignOutAlt,
  FaClock,
  FaCheckCircle,
  FaFire,
  FaBars,
  FaPlus,
  FaChevronRight,
} from "react-icons/fa";

function Kitchen() {
  const [activePage, setActivePage] = useState("dashboard");

  const [orders, setOrders] = useState([
    {
      id: 101,
      customer: "Student 01",
      item: "Chicken Mo:Mo",
      quantity: 2,
      total: 300,
      status: "Pending",
    },
    {
      id: 102,
      customer: "Student 02",
      item: "Chicken Biryani",
      quantity: 1,
      total: 250,
      status: "Preparing",
    },
    {
      id: 103,
      customer: "Student 03",
      item: "Samosa",
      quantity: 2,
      total: 80,
      status: "Ready",
    },
    {
      id: 104,
      customer: "Student 04",
      item: "Veg Thukpa",
      quantity: 1,
      total: 150,
      status: "Pending",
    },
  ]);

  const [menuItems, setMenuItems] = useState([
    { name: "Chicken Mo:Mo", sold: 24, price: 150 },
    { name: "Chicken Biryani", sold: 18, price: 250 },
    { name: "Samosa", sold: 32, price: 40 },
    { name: "Chicken Chowmein", sold: 15, price: 150 },
  ]);

  const updateStatus = (id, status) => {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  const addMenuItem = () => {
    const name = prompt("Enter food name:");
    const price = prompt("Enter price:");

    if (name && price) {
      setMenuItems([
        ...menuItems,
        {
          name,
          price: Number(price),
          sold: 0,
        },
      ]);
    }
  };

  const pending = orders.filter((o) => o.status === "Pending").length;
  const preparing = orders.filter((o) => o.status === "Preparing").length;
  const ready = orders.filter((o) => o.status === "Ready").length;

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning, Chef";
    if (hour < 18) return "Good Afternoon, Chef";
    return "Good Evening, Chef";
  };

  return (
    <div className="kitchen">

      {/* SIDEBAR */}
      <aside className="kitchen-sidebar">

        <div className="kitchen-logo">
          <img src="/canteen-logo.png" alt="Canteen Logo" />
          <div>
            <h2>CANTEEN</h2>
            <small>MANAGEMENT SYSTEM</small>
          </div>
        </div>

        <div className="sidebar-menu">

          <button
            className={activePage === "dashboard" ? "side-active" : ""}
            onClick={() => setActivePage("dashboard")}
          >
            <FaTachometerAlt />
            Dashboard
          </button>

          <button
            className={activePage === "orders" ? "side-active" : ""}
            onClick={() => setActivePage("orders")}
          >
            <FaClipboardList />
            Orders
          </button>

          <button
            className={activePage === "menu" ? "side-active" : ""}
            onClick={() => setActivePage("menu")}
          >
            <FaUtensils />
            Menu
          </button>

          <button>
            <FaBox />
            Inventory
          </button>

          <button>
            <FaChartBar />
            Reports
          </button>

          <button>
            <FaUser />
            Profile
          </button>

          <button>
            <FaSignOutAlt />
            Logout
          </button>

        </div>

        <img className="pot-watermark" src="/pot.png" alt="" />

        <div className="chef-card">
          <FaClock />
          <div>
            <strong>{getGreeting()}</strong>
            <span>Ready to cook</span>
          </div>
        </div>

      </aside>

      {/* MAIN */}
      <main className="kitchen-main">

        {/* HEADER */}
        <header className="kitchen-header">

          <div>
            <h1>
              {activePage === "dashboard"
                ? "Kitchen Dashboard"
                : activePage === "orders"
                ? "Today's Orders"
                : "Menu Management"}
            </h1>

            <p>
              {activePage === "dashboard"
                ? "Prepare and manage student orders"
                : activePage === "orders"
                ? "View and update student orders"
                : "Add and manage food items"}
            </p>
          </div>

          <div className="chef-profile">
            <span>{getGreeting()}</span>
            <img src="/chef.jpg" alt="Chef" />
          </div>

        </header>

        {/* DASHBOARD */}
        {activePage === "dashboard" && (
          <>
            <div className="summary">

              <div className="summary-card">
                <FaClipboardList />
                <div>
                  <h3>{orders.length}</h3>
                  <p>Total Orders</p>
                </div>
              </div>

              <div className="summary-card">
                <FaClock />
                <div>
                  <h3>{pending}</h3>
                  <p>Pending</p>
                </div>
              </div>

              <div className="summary-card">
                <FaFire />
                <div>
                  <h3>{preparing}</h3>
                  <p>Preparing</p>
                </div>
              </div>

              <div className="summary-card">
                <FaCheckCircle />
                <div>
                  <h3>{ready}</h3>
                  <p>Ready</p>
                </div>
              </div>

            </div>

            <section className="panel">

              <div className="panel-title">
                <h2>Today's Orders</h2>

                <button onClick={() => setActivePage("orders")}>
                  View All <FaChevronRight />
                </button>
              </div>

              <OrderTable
                orders={orders.slice(0, 4)}
                updateStatus={updateStatus}
              />

            </section>

            <section className="panel">

              <div className="panel-title">
                <h2>Today's Best Selling Items</h2>
              </div>

              <div className="selling-list">

                {menuItems
                  .sort((a, b) => b.sold - a.sold)
                  .slice(0, 4)
                  .map((item, index) => (
                    <div className="selling-item" key={index}>
                      <span className="rank">{index + 1}</span>

                      <div>
                        <strong>{item.name}</strong>
                        <small>Rs. {item.price}</small>
                      </div>

                      <b>{item.sold} sold</b>
                    </div>
                  ))}

              </div>

            </section>
          </>
        )}

        {/* ORDERS */}
        {activePage === "orders" && (
          <section className="panel orders-panel">

            <div className="panel-title">
              <h2>All Orders</h2>
              <span>{orders.length} orders</span>
            </div>

            <OrderTable
              orders={orders}
              updateStatus={updateStatus}
            />

          </section>
        )}

        {/* MENU */}
        {activePage === "menu" && (
          <section className="panel">

            <div className="panel-title">
              <h2>Food Menu</h2>

              
            </div>

            <div className="menu-list">

              {menuItems.map((item, index) => (
                <div className="menu-row" key={index}>

                  <div>
                    <strong>{item.name}</strong>
                    <span>Rs. {item.price}</span>
                  </div>

                  <b>{item.sold} sold today</b>

                </div>
              ))}

            </div>

          </section>
        )}

      </main>
    </div>
  );
}


/* ORDER TABLE */
function OrderTable({ orders, updateStatus }) {
  return (
    <div className="order-table">

      <div className="table-head">
        <span>ORDER ID</span>
        <span>CUSTOMER</span>
        <span>ITEM</span>
        <span>TOTAL</span>
        <span>STATUS</span>
        <span>ACTION</span>
      </div>

      {orders.map((order) => (
        <div className="table-row" key={order.id}>

          <span>#{order.id}</span>

          <span>{order.customer}</span>

          <span>
            {order.item} × {order.quantity}
          </span>

          <span>Rs. {order.total}</span>

          <span>
            <b className={`status ${ order.status.toLowerCase() } `}>
              {order.status}
            </b>
          </span>

          <span>
            {order.status === "Pending" && (
              <button
                className="action-btn"
                onClick={() =>
                  updateStatus(order.id, "Preparing")
                }
              >
                Start Preparing
              </button>
            )}

            {order.status === "Preparing" && (
              <button
                className="action-btn"
                onClick={() =>
                  updateStatus(order.id, "Ready")
                }
              >
                Mark Ready
              </button>
            )}

            {order.status === "Ready" && (
              <button
                className="action-btn"
                onClick={() =>
                  updateStatus(order.id, "Completed")
                }
              >
                Complete
              </button>
            )}

            {order.status === "Completed" && (
              <span className="completed">
                Done
              </span>
            )}
          </span>

        </div>
      ))}

    </div>
  );
}

export default Kitchen;

