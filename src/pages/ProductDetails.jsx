import Navbar from "../components/Navbar"
import { useParams } from "react-router-dom"
import { useEffect,useState } from "react"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
function ProductDetails(){

const {id}=useParams()
const { addToCart } = useContext(CartContext)
const [product,setProduct]=useState({})

useEffect(()=>{

fetch(`https://fakestoreapi.com/products/${id}`)
.then(res=>res.json())
.then(data=>setProduct(data))

},[])

return(

<>

<Navbar/>

<div style={{padding:"40px"}}>

<img src={product.image} height="200"/>

<h2>{product.title}</h2>

<p>{product.description}</p>

{/* <h3>₹{(product.price * 83).toFixed(0)}</h3> */}

<h3>
{new Intl.NumberFormat("en-IN", {
style: "currency",
currency: "INR"
}).format(product.price * 83)}
</h3>
<button onClick={() => addToCart(product)}>
Add To Cart
</button>
</div>

</>

)

}

export default ProductDetails

