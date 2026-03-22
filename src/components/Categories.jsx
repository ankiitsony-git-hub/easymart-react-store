function Categories(){

const items = [
"Artisanal Decor",
"Traditional Weaves",
"Heritage Furniture",
"Jewelry",
"Home & Kitchen",
"Fashion",
"Arts & Crafts"
]

return(

<div className="categories">

{items.map((item,index)=>(

<div className="category" key={index}>

<p>{item}</p>

</div>

))}

</div>

)

}

export default Categories