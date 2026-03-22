// import Navbar from "../components/Navbar"
import {useEffect,useState} from "react"
import {Link} from "react-router-dom"

function Products(){

const [products,setProducts]=useState([])

useEffect(()=>{

fetch("https://fakestoreapi.com/products")
.then(res=>res.json())
.then(data=>setProducts(data))

},[])

return(

<>



<div className="products">

{products.map(product=>(

<div key={product.id} className="card">

<img src={product.image} height="120"/>

<h4>{product.title}</h4>

<p>₹{(product.price * 83).toFixed(0)}</p>
<Link to={`/product/${product.id}`}>

<button>View</button>

</Link>

</div>

))}

</div>

</>

)

}

export default Products

