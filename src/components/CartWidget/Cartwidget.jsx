import { useState } from "react";
import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { styled } from "@mui/material/styles";
import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";
import "./CartWidget.css";

const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${theme.palette.background.paper}`,
    padding: "0 4px",
  },
}));

export default function CartWidget() {
  const { cartQuantity, cart, removeFromCart, cartTotal } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  const toggleCart = () => setIsOpen(!isOpen);

  return (
    <>
      <IconButton aria-label="cart" onClick={toggleCart}>
        <StyledBadge badgeContent={cartQuantity()} color="secondary">
          <ShoppingCartIcon style={{ color: "white" }} />
        </StyledBadge>
      </IconButton>

      <div className={`cart-overlay ${isOpen ? "open" : ""}`}>
        <div className="cart-content">
          <div className="cart-header">
            <h3>Tu Carrito</h3>
            <button className="close-btn" onClick={toggleCart}>
              X
            </button>
          </div>

          {cart.length === 0 ? (
            <p>El carrito está vacío</p>
          ) : (
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item-card">
                  <img src={item.url} alt={item.name} className="cart-thumb" />
                  <div>
                    <p>{item.name}</p>
                    <p>
                      ${item.price} x {item.quantity}
                    </p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)}>🗑️</button>
                </div>
              ))}

              <div className="cart-footer">
                <h4>Total: ${cartTotal()}</h4>
                <Link
                  to="/checkout"
                  className="checkout-btn"
                  onClick={toggleCart}
                >
                  Finalizar Compra
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}