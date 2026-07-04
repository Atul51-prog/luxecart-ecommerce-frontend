import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
function ProductDetails() {

  const [product,setProduct]=useState(null);
  const { id }=useParams();

  useEffect(() => {
  async function getProduct() {
    const response = await fetch(`https://dummyjson.com/products/${id}`);
    const data = await response.json();

    setProduct(data);
  }

  getProduct();
}, [id]);
if(!product){
  return <h1>Loading Product....</h1>
}
  
    return (
  <div className="product-details-page">
    <img src={product.thumbnail} alt={product.title} />

    <div className="product-details-info">
      <p>{product.category}</p>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <h2>${product.price}</h2>
      <p>Rating: {product.rating}</p>
      <button>Add to Cart</button>
    </div>
  </div>
);
  
}

export default ProductDetails;