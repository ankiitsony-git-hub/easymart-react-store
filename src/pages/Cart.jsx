import Navbar from "../components/Navbar"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { Link } from "react-router-dom"

function Cart(){

const { cart, removeFromCart, increaseQty, decreaseQty } = useContext(CartContext)

const total = cart.reduce((sum,item)=>sum + item.price * item.qty,0)

return(

<>
<Navbar/>

<div className="cart-container">

<div className="cart-left">

<h2>Your Shopping Cart</h2>

{cart.map(item => (

<div key={item.id} className="cart-item">

<img src={item.image} height="90"/>

<h4>{item.title}</h4>

<p>₹{(item.price*83).toFixed(0)}</p>

<div className="qty">

<button onClick={()=>decreaseQty(item.id)}>-</button>

<span>{item.qty}</span>

<button onClick={()=>increaseQty(item.id)}>+</button>

</div>

<button onClick={()=>removeFromCart(item.id)}>
Remove
</button>

</div>

))}

</div>


<div className="cart-right">

<h3>Order Summary</h3>

<p>Total Items : {cart.length}</p>

<p>Total Price : ₹{(total*83).toFixed(0)}</p>

<Link to="/checkout">
<button className="checkout-btn">
Proceed To Checkout
</button>
</Link>

</div>

</div>

</>

)

}

export default Cart