import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProducts, getProductsByCategory } from "../../firebase/db";
import ItemList from "./ItemList";

export default function ItemListContainer({ greeting }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    const asyncFunc = categoryId ? getProductsByCategory : getProducts;

    asyncFunc(categoryId)
      .then((res) => setItems(res))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [categoryId]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>
        {greeting} {categoryId && ` - ${categoryId}`}
      </h2>

      {loading ? <p>Cargando productos...</p> : <ItemList items={items} />}
    </div>
  );
}