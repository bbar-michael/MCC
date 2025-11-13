import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Merchandise.css";

export const Merchandise = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const initial = location.state?.cart ?? [];
  const [cart, setCart] = React.useState(initial);

  function updateQty(cartKey, type) {
    setCart(prev => prev.map(it => 
      it.cartKey === cartKey 
        ? { ...it, qty: Math.max(1, (it.qty || 1) + (type === "inc" ? 1 : -1)) } 
        : it 
    ));
  }

  function removeItem(cartKey) {
    setCart(prev => prev.filter(it => it.cartKey !== cartKey));
  }

  function continueShopping() {
    navigate("/", { state: { cart } });
  }

  const total = cart.reduce((s, i) => s + (i.qty || 0) * (i.price || 0), 0).toFixed(2);

  return (
    <div className="merch-page">
      <div className="cart-wrap">
        <h2>Your Cart</h2>

        {cart.length === 0 ? (
          <div className="empty">Your cart is empty.</div>
        ) : (
          <table className="cart-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Name</th>
                <th>Details</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map(item => (
                <tr key={item.cartKey}>
                  <td className="imgcell">
                    <img src={item.img} alt={item.name} />
                  </td>
                  <td>{item.name}</td>
                  <td>
                    {item.selectedSize && item.selectedColor ? (
                      <div className="item-variants">
                        <span className="variant-tag">Size: {item.selectedSize}</span>
                        <span className="variant-tag">Color: {item.selectedColor}</span>
                      </div>
                    ) : (
                      <span className="variant-tag">Standard</span>
                    )}
                  </td>
                  <td>${(item.price || 0).toFixed(2)}</td>
                  <td>
                    <div className="qty">
                      <button onClick={() => updateQty(item.cartKey, "dec")}>-</button>
                      <span>{item.qty}</span>
                      <button onClick={() => updateQty(item.cartKey, "inc")}>+</button>
                    </div>
                  </td>
                  <td className="subtotal">${((item.price || 0) * (item.qty || 0)).toFixed(2)}</td>
                  <td>
                    <button className="remove" onClick={() => removeItem(item.cartKey)}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div className="summary">
          <div className="total">Total: ${total}</div>
          <div className="actions">
            <button className="ghost" onClick={continueShopping}>
              Continue shopping
            </button>
            <button className="primary" disabled={cart.length === 0}>
              Pay now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};