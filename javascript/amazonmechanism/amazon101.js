let allproductshtml = ""; // Added 'let' declaration for variable

products.forEach((product) => { 
  let eachproducthtml = `
    <div class="product-box"> 
      <p class="product-name">${product.name}</p>
      <div class="ratings-div">
        <p class="stars">${product.ratings.stars} ${product.ratings.reviews}</p>
      </div>
      <p class="price">${(product.priceCents/100).toFixed(2)}</p>
      <div class = "added-to-cart-${product.ID} before-click">&#9745; Added </div> 
      <div class="buttonsection"> 
        <button class="add-to-cart" data-js-product-id="${product.ID}">Add to Cart</button>
      </div> 
    <select class = "quantity-selector-${product.ID}" data-js-product-id = ${product.ID}" name = "options"> 
    <option value = "1">1</option>
    <option value = "2">2</option>
    <option value = "3">3</option>
    <option value = "4">4</option>
    <option value = "5">5</option>
    <option value = "6">6</option>
    <option value = "7">7</option>
  </select>
 
    </div> 
  `;
  allproductshtml += eachproducthtml; 
}); 

document.querySelector('.products-grid').innerHTML = allproductshtml; 


const everyaddtocartbutton = document.querySelectorAll(".add-to-cart");


everyaddtocartbutton.forEach((thisbutton) => { 
  thisbutton.addEventListener("click", () => { 
    const thisProductId = thisbutton.dataset.jsProductId; 

    addedDiv = document.querySelector(`.added-to-cart-${thisProductId}`)  
    addedDiv.classList.add("after-click")

    
    //check if item is in cart 
    let existingItem;

    cart.forEach( (item) => { 
      if (thisProductId === item.cartProductId) {
        existingItem = item  }
      }); 

    selectorElement = document.querySelector(`.quantity-selector-${thisProductId}`)
    const quantity =  parseInt(selectorElement.value)

    if (existingItem) { 
      existingItem.quantity += quantity; 
    }
    else{ 
    
      
      cart.push( { 
        cartProductId: thisProductId,
        quantity: quantity 
      }); }
  
    //Incrementing cart quantity
    let cartQuantity = 0;

    cart.forEach( (item) => { 
      cartQuantity += item.quantity; 
    }) 

    function removeAdded()  { 
      document.querySelector(`.added-to-cart-${thisProductId}.after-click`).innerHTML  = " "

    }

    setTimeout(removeAdded,2000)

    console.log(cart); 
    console.log(cartQuantity); 
  }); 
}); 


  


