import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AppContext } from "../context/AppContext";
import Swal from "sweetalert2";

const ProductCard = ({ product, onLoad }) => {
  const { addToCart, cart } = useContext(CartContext);
  const { t } = useContext(AppContext);
  const inCart = cart.find(item => item.id === product.id)?.quantity || 0;

  const handleAdd = () => {
    addToCart(product);
    Swal.fire({ icon:'success', title:'✔', text:`${product.name} ${t.add}`, timer:1200, showConfirmButton:false });
  };
  return (
    <div className="card m-2 shadow-sm" style={{ width:"18rem", borderRadius:"15px" }}>
      <img src={`https://picsum.photos/300/200?random=${product.id}`} className="card-img-top" alt={product.name} style={{ borderRadius:"15px 15px 0 0", height:"200px", objectFit:"cover" }} onLoad={onLoad} />
      <div className="card-body text-center position-relative">
        {inCart > 0 && <span className="badge bg-success position-absolute top-0 start-100 translate-middle">{inCart}</span>}
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">{t.price}: ${product.price}</p>
        <button className="btn btn-primary w-100" onClick={handleAdd}>{t.add}</button>
      </div>
    </div>
  );
};

export default ProductCard;
