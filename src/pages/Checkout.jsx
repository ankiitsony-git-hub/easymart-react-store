import Navbar from "../components/Navbar"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Checkout(){

const { cart } = useContext(CartContext)

const total = cart.reduce((sum,item)=>sum + item.price * item.qty,0)

return(

<>

<Navbar/>

<div className="checkout-container">

<div className="checkout-left">

<h2>Shipping Details</h2>

<input placeholder="Full Name" />

<input placeholder="Phone Number" />

<input placeholder="Address" />

<input placeholder="City" />

<input placeholder="Pincode" />

<h3>Payment Method</h3>

<select>

<option>UPI</option>

<option>Credit / Debit Card</option>

<option>Cash On Delivery</option>

</select>

<button className="place-order">
Place Order
</button>

</div>


<div className="checkout-right">

<h3>Order Summary</h3>

<p>Items : {cart.length}</p>

<p>Total Price : ₹{(total*83).toFixed(0)}</p>

</div>

</div>

</>

)

}

export default Checkout