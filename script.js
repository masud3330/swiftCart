

// catagory fetch function
fetch("https://fakestoreapi.com/products/categories")
.then(res=>res.json())
.then(data=>catagoryShowFunction(data))

const catagoryShowFunction=(catagorys)=>{
  // console.log(catagorys)
  const catagoryBtn= document.getElementById("catagoryBtn")
  catagoryBtn.innerHTML=" "
let index=0
  for(let catagory of catagorys){index,
    // console.log(index, catagory)
    index++
    
    const btn= document.createElement("div")
    // console.log(btn)
    btn.innerHTML=`<button  class="btn btn-active btn-outline" id="catagory-btn"  >${catagory}</button>`
    
    btn.addEventListener("click", () => {
      // console.log(catagory)
    fetch(`https://fakestoreapi.com/products/category/${catagory}`)
    .then(res=>res.json())
    .then(data=>allProductShowFunction(data))
  });
    
    catagoryBtn.append(btn)

  }
  
}

// btnactive function

const catagoryBtnFun=(catagory)=>{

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
      <button class="btn btn-outline" onclick="loadProductDetails(${product.id})">Details</button>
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

// loadProductDetails
const loadProductDetails=(id)=>{
 fetch(`https://fakestoreapi.com/products/${id}`)
 .then(res=>res.json())
 .then(data=>displayProductDetails(data))
}

const displayProductDetails=(product)=>{
  // console.log(product)

  const productContainer= document.getElementById("productContainer")
  productContainer.innerHTML=`<div class="space-y-5">
                    <p class="text-md font-bold">Title: ${product.title}</p>
                    <p>Description: ${product.description}</p>
                    <p>Rating: ${product.rating.rate}</p>
                    <button class="btn btn-primary">Buy Now</button>
                </div>`
  document.getElementById("product_modal").showModal()
}

// tranding product
fetch("https://fakestoreapi.com/products")
.then(res=>res.json())
.then(data=>allproduct(data))

const allproduct=(products)=>{
  const trandingCard= document.getElementById("trandingCard")
  trandingCard.innerHTML=""
  products.filter(product=>{
    if(product.rating.rate>4){
      const card= document.createElement("div")
      card.innerHTML=`<div class="card bg-base-100 w-64 shadow-sm gap-5">
            <figure>
                <img src=${product.image} alt="Shoes" class="w-20" />
            </figure>
            <div class="card-body">
                <h2 class="card-title">
                    ${product.category}
                    <div class=" badge-secondary">$ ${product.price}</div>
                </h2>
                <P>Rating: ${product.rating.rate}</P>
        <div class="flex justify-between items-center">
        <button  class=" btn btn-outline" onclick="displayProductDetails(${product.price})">Details</button>
        <button class=" btn btn-primary">Add to Cart</button>
        </div>
            </div>
        </div>`
        trandingCard.append(card)
      //  console.log(product)
    }
   
  })
}

// netlify link

// https://strong-meringue-3ed15b.netlify.app/

 
