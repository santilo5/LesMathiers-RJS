import { Link } from "react-router-dom";

export default function ItemList({ items }) {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
        justifyContent: "center",
      }}
    >
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "8px",
            width: "220px",
            height: "350px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
          }}
        >
          <img
            src={item.url}
            alt={item.name}
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "4px",
              border: "1px solid #eee",
              marginBottom: "10px",
            }}
          />

          <div style={{ flexGrow: 1 }}>
            <h3 style={{ margin: "5px 0" }}>{item.name}</h3>
            <p style={{ margin: "5px 0" }}>Precio: ${item.price}</p>
          </div>

          <Link
            to={`/item/${item.id}`}
            style={{
              display: "block",
              marginTop: "10px",
              background: "#1976d2",
              color: "white",
              textAlign: "center",
              padding: "8px",
              textDecoration: "none",
              borderRadius: "4px",
            }}
          >
            Ver detalle
          </Link>
        </div>
      ))}
    </div>
  );
}