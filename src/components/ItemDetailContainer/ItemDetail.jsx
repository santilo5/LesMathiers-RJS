import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { toast } from "react-toastify";

export default function ItemDetail({ item }) {
  const [count, setCount] = useState(1);
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart(item, count);
    toast.success(`${item.name} agregado x${count}`, {
      position: "top-right",
      icon: "✅",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
    });
  };

  return (
    <div style={{ display: "flex", padding: "20px", gap: "20px" }}>
      <img src={item.url} alt={item.name} style={{ maxWidth: "300px" }} />
      <div>
        <h1>{item.name}</h1>
        <p>{item.description}</p>
        <h3>Precio: ${item.price}</h3>

        <div style={{ margin: "20px 0" }}>
          <button onClick={() => setCount((c) => (c > 1 ? c - 1 : 1))}>
            -
          </button>
          <span style={{ margin: "0 10px" }}>{count}</span>
          <button onClick={() => setCount((c) => c + 1)}>+</button>
        </div>

        <button
          onClick={handleAdd}
          style={{
            padding: "10px 20px",
            background: "#2e7d32",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
}