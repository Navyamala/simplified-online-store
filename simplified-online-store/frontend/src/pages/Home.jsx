import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>🛒 Online Store</h1>

      <div style={{ display: "flex", gap: "20px" }}>
        {products.map(p => (
          <div key={p._id} style={{
            border: "1px solid #ddd",
            padding: "10px",
            width: "200px",
            borderRadius: "10px",
            boxShadow: "0 0 10px #ccc"
          }}>
            <img src={p.image} width="100%" />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}