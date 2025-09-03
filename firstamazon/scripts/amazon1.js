import {cart, addToCart} from "../data/cart.js"
import {products} from "../data/products.js"
import {formatCurrency } from "./utils/money.js";


let prouductsHTML = " "; 

products.forEach((product) => {   //product is a looping variable. use this 'product' to access Each properties of 'products' class
let each_product_html = `
<div class = "product-container"> 
  <div class = "image-container"> 
    <img class = "product-image" src = "${product.image}" > 
  </div>
  
  <div class = "product-name">${product.name}</div>
        
  <div class = "product-rating-container">
    <div class = "product-rating-stars">
      <img class = "rating-stars-img" src = "images/ratings/rating-${product.rating.stars}.png">
    </div>
          
    <div class = "product-rating-count">${product.rating.count}</div>    
  </div>


  <div class ="product-price">${formatCurrency(product.priceCents)}</div>

  <div class = "prodcut-quantity-container"> 
  <select class = "quantity-selector" name = "options"> 
    <option value = "1">1</option>
    <option value = "2">2</option>
    <option value = "3">3</option>
    <option value = "4">4</option>
    <option value = "5">5</option>
    <option value = "6">6</option>
    <option value = "7">7</option>
  </select>
  </div>


    
  <div class ="button-section"> 
    <button class ="add-to-cart-button button-primary js-add-to-cart" 
    data-product-id="${product.id}"> Add to Cart </button>
  </div>
  
</div>`

prouductsHTML += each_product_html

}); //Dont forget to close for each

//.toFixed(2) converts number into string with 2 decimals


//Adding html to the html page
document.querySelector('.js-products-grid').innerHTML = prouductsHTML; 


function updateCartQuantity () { 
  let cartQuantity = 0;
  cart.forEach( (item) => { 
    cartQuantity += item.quantity;
  }); 

  document.querySelector('.js-cart-quantity').innerHTML = cartQuantity //Update the top left cart icon 
  console.log(cartQuantity); 
  console.log(cart); 

}



document.querySelectorAll('.js-add-to-cart').forEach( (button) => { 
            button.addEventListener('click', () => {
              const productId = button.dataset.productId;
              addToCart(productId); 
              updateCartQuantity(); 
             }); //closing for eventlistener
            }); //closing for forEach
                 


