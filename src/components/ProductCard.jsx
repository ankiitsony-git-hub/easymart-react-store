import { Link } from "react-router-dom"

function ProductCard({product}){

return(

<div className="product-card">

<img src={product.image}/>

<h4>{product.title}</h4>

{/* <p>₹{(product.price * 83).toFixed(0)}</p> */}
<p>
{new Intl.NumberFormat("en-IN", {
style: "currency",
currency: "INR"
}).format(product.price * 83)}
</p>
<Link to={`/product/${product.id}`}>

<button>View</button>

</Link>

</div>

)

}

export default ProductCard