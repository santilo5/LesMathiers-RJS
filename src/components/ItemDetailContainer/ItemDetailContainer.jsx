import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProduct } from "../../firebase/db";
import ItemDetail from "./ItemDetail";

export default function ItemDetailContainer() {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const { itemId } = useParams();

  useEffect(() => {
    setLoading(true);
    getProduct(itemId)
      .then((res) => {
        if (res) setItem(res);
        else console.log("No existe el producto");
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading) return <p>Cargando...</p>;

  return item ? <ItemDetail item={item} /> : <p>Producto no encontrado</p>;
}