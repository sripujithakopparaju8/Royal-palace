const menu = [
  { name: "Pizza", price: 250 },
  { name: "Burger", price: 150 },
  { name: "Pasta", price: 200 },
  { name: "Sandwich", price: 120 },
  { name: "Fried Rice", price: 180 },
  { name: "Noodles", price: 170 }
];

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      page: 0,
      name: "",
      phone: "",
      table: null,
      cart: [],
      payment: "",
      orders: [], // Stores all completed orders
      showOrderAgain: false,
    };
  }

  addItem = (item) => {
    const exist = this.state.cart.find((i) => i.name === item.name);
    if (exist) {
      exist.qty++;
      this.setState({ cart: [...this.state.cart] });
    } else {
      this.setState({ cart: [...this.state.cart, { ...item, qty: 1 }] });
    }
  };

  subtotal = () => this.state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  discount = () => {
    const sub = this.subtotal();
    return sub > 500 ? Math.round(sub * 0.1) : 0;
  };

  total = () => this.subtotal() - this.discount();

  placeOrder = () => {
    const { name, phone, table, cart, payment } = this.state;
    const newOrder = {
      name,
      phone,
      table,
      cart: [...cart],
      payment,
      subtotal: this.subtotal(),
      discount: this.discount(),
      total: this.total(),
    };
    this.setState((prevState) => ({
      orders: [...prevState.orders, newOrder],
      showOrderAgain: true,
      page: 4, // Move to confirmation page
    }));
  };

  orderAgain = () => {
    this.setState({
      page: 0,
      name: "",
      phone: "",
      table: null,
      cart: [],
      payment: "",
      showOrderAgain: false,
    });
  };

  render() {
    const { page, name, phone, table, cart, payment, orders, showOrderAgain } = this.state;
    return (
      <div className="container">
        {/* HOME PAGE */}
        {page === 0 && (
          <div className="page">
            <h1>🍽 Royal Palace</h1>
            <div className="center">
              <button onClick={() => this.setState({ page: 1 })}>Start Booking</button>
            </div>
          </div>
        )}

        {/* CUSTOMER DETAILS */}
        {page === 1 && (
          <div className="page">
            <h2>Customer Details</h2>
            <div className="center">
              <input
                placeholder="Name"
                value={name}
                onChange={(e) => this.setState({ name: e.target.value })}
              />
              <input
                type="tel"
                placeholder="10 digit phone"
                maxLength="10"
                value={phone}
                onChange={(e) => {
                  const v = e.target.value.replace(/\D/g, "");
                  this.setState({ phone: v });
                }}
              />
              {phone && phone.length !== 10 && <p style={{ color: "red" }}>Enter 10 digit number</p>}
            </div>
            <h3>Select Table</h3>
            <div className="table-grid">
              {[1, 2, 3, 4, 5, 6].map((t) => (
                <div
                  key={t}
                  className={table === t ? "table selected" : "table"}
                  onClick={() => this.setState({ table: t })}
                >
                  Table {t}
                </div>
              ))}
            </div>
            <div className="center">
              <button
                disabled={!name || phone.length !== 10 || !table}
                onClick={() => this.setState({ page: 2 })}
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* MENU */}
        {page === 2 && (
          <div className="page">
            <h2>Menu</h2>
            {menu.map((item) => (
              <div className="menu-item" key={item.name}>
                <span>{item.name} ₹{item.price}</span>
                <button onClick={() => this.addItem(item)}>Add</button>
              </div>
            ))}
            <div className="cart">
              <h3>Cart</h3>
              {cart.map((i) => (
                <div className="cart-item" key={i.name}>
                  <span>{i.name} x{i.qty}</span>
                  <span>₹{i.price * i.qty}</span>
                </div>
              ))}
              <h3>Total ₹{this.subtotal()}</h3>
              <div className="center">
                <button
                  disabled={cart.length === 0}
                  onClick={() => this.setState({ page: 3 })}
                >
                  Proceed to Payment
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PAYMENT */}
        {page === 3 && (
          <div className="page">
            <h2>Select Payment Method</h2>
            <div className="payment-option" onClick={() => this.setState({ payment: "UPI" })}>
              UPI Payment
            </div>
            <div className="payment-option" onClick={() => this.setState({ payment: "Cash" })}>
              Cash Payment
            </div>
            <div className="center">
              <button disabled={!payment} onClick={this.placeOrder}>
                Continue
              </button>
            </div>
          </div>
        )}

        {/* QR or Cash Confirmation */}
        {page === 3 && payment === "UPI" && (
          <div className="page">
            <h2>Scan to Pay</h2>
            <div className="qr-box">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=UPI-PAYMENT" />
              <p>Scan using Google Pay / PhonePe / Paytm</p>
            </div>
            <div className="center">
              <button onClick={() => this.setState({ page: 4 })}>Payment Done</button>
            </div>
          </div>
        )}

        {page === 3 && payment === "Cash" && (
          <div className="page">
            <h2>Cash Payment</h2>
            <p>Payment Successful</p>
            <div className="center">
              <button onClick={() => this.setState({ page: 4 })}>Continue</button>
            </div>
          </div>
        )}

        {/* ORDER SUMMARY */}
        {page === 4 && (
          <div className="page">
            <h1>✅ Order Confirmed</h1>
            <div className="summary">
              <p><b>Name:</b> {name}</p>
              <p><b>Phone:</b> {phone}</p>
              <p><b>Table:</b> {table}</p>
              <p><b>Payment:</b> {payment}</p>
              <h3>Food Ordered</h3>
              {cart.map((i) => (
                <p key={i.name}>{i.name} x{i.qty} = ₹{i.price * i.qty}</p>
              ))}
              <p>Subtotal ₹{this.subtotal()}</p>
              <p>Discount ₹{this.discount()}</p>
              <div className="total">Total Paid ₹{this.total()}</div>
            </div>
            {showOrderAgain && (
              <div className="center">
                <button onClick={this.orderAgain}>Order Again</button>
              </div>
            )}
          </div>
        )}

        {/* Total Orders Display */}
        <div className="page" style={{ marginTop: "20px" }}>
          <h3>Total Orders Placed: {orders.length}</h3>
          <ul>
            {orders.map((order, index) => (
              <li key={index}>
                Order {index + 1}: {order.name} - ₹{order.total}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);