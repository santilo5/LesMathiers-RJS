import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { createOrder } from "../../firebase/db";
import { serverTimestamp } from "firebase/firestore";

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const [orderId, setOrderId] = useState(null);
  const [buyer, setBuyer] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const handleInputChange = (e) => {
    setBuyer({
      ...buyer,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    if (!buyer.name || !buyer.phone || !buyer.email) {
      alert("Por favor completa todos los campos");
      return;
    }

    if (cart.length === 0) {
      alert("El carrito está vacío");
      return;
    }

    const order = {
      buyer: buyer,
      items: cart.map((item) => ({
        id: item.id,
        title: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total: cartTotal(),
      date: serverTimestamp(),
    };

    const id = await createOrder(order);
    setOrderId(id);
    clearCart();
  };

  if (orderId) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <h2>¡Gracias por tu compra!</h2>
        <p>
          Tu número de orden es: <strong>{orderId}</strong>
        </p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
      <h2>Checkout - Finalizar Compra</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "15px" }}
      >
        <input
          type="text"
          name="name"
          placeholder="Nombre y Apellido"
          value={buyer.name}
          onChange={handleInputChange}
          style={{ padding: "10px" }}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Teléfono"
          value={buyer.phone}
          onChange={handleInputChange}
          style={{ padding: "10px" }}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={buyer.email}
          onChange={handleInputChange}
          style={{ padding: "10px" }}
        />

        <h3>Total a pagar: ${cartTotal()}</h3>

        <button
          type="submit"
          style={{
            padding: "15px",
            background: "black",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Generar Orden
        </button>
      </form>
    </div>
  );
}