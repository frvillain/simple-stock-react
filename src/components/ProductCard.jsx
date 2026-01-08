function ProductCard(props) {
  const { product, onDelete, onEdit } = props;

  const lowStock = product.quantity < 5;

  return (
    <div className={`card ${lowStock ? "low-stock" : ""}`}>
      <h3>{product.name}</h3>
      <p>Category:{product.category}</p>
      <p className="price">₱{product.price}</p>
      <div className="stock-info">
        <span>Qty: {product.quantity}</span>
      </div>

      <div className="actions">
        <button
          className="btn-edit"
          onClick={() => onEdit(product._id, product.name, product.price)}
          style={{ marginRight: "5px" }}
        >
          Edit
        </button>
        <button className="btn-delete" onClick={() => onDelete(product._id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
