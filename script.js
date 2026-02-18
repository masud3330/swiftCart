

// catagory fetch function
fetch("https://fakestoreapi.com/products/categories")
.then(res=>res.json())
.then(data=>catagoryShowFunction(data))

const catagoryShowFunction=(catagorys)=>{
  // console.log(catagorys)
  const catagoryBtn= document.getElementById("catagoryBtn")
  catagoryBtn.innerHTML=" "

  for(let catagory of catagorys){
    const btn= document.createElement("div")
    btn.innerHTML=`<button class="btn btn-active btn-outline" >${catagory}</button>`
    
    btn.addEventListener("click", () => {
      // console.log(catagory)
    fetch(`https://fakestoreapi.com/products/category/${catagory}`)
    .then(res=>res.json())
    .then(data=>allProductShowFunction(data))
  });
    
    catagoryBtn.append(btn)

  }
  
}


// all product show functionalty
fetch("https://fakestoreapi.com/products")
.then(res=>res.json())
.then(data=>allProductShowFunction(data))

const allProductShowFunction=(allProducts)=>{
   
    const allProductShow= document.getElementById("allProductCardShow")
    //  console.log(allProducts, allProductShow)
     allProductShow.innerHTML=" "

     for(let product of allProducts){
        // console.log(product)
        const productCard= document.createElement("div")
        productCard.innerHTML=`<div class="card bg-base-100 w-72 shadow-sm">
  <figure>
    <img class="h-36"
    src=${product.image}
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">
      ${product.category}
      <div class="badge  shadow-md">${product.rating.rate} [${product.rating.count}]</div>
    </h2>
    
    <p class="text-md">${product.title}</p>
    <p class="text-lg font-bold">${product.price}$</p>
    <div class="card-actions justify-end">
      <button class="btn btn-outline">Details</button>
      <button class=" btn btn-primary" onclick="addToCart(${product.id})">Add to cart</button>
    </div>
  </div>
</div>`
allProductShow.append(productCard)
     }

}

// addToCart
let carts=[]
const addToCart=(id)=>{
  
  carts.push(id)
  console.log(carts, carts.length)
  const badge= document.getElementById("shopCart")
badge.innerHTML=""
const count= document.createElement("div")
count.innerHTML=`<p>Cart--${carts.length}</p>`
badge.append(count)

}
