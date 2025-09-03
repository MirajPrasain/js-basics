export let cart = [ { 
  productId:  'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',  
  quantity: 2 }, 
  { 
  productId: '58b4fc92-e98c-42aa-8c55-b6b79996769a', 
  quantity: 3  }, 


]; 


export function addToCart(productId) { 

  let matchingItem;
  cart.forEach( (item) => { 
    if (productId === item.productId) { 
      matchingItem= item;   //save in matching item variable if it is already in the item
    }
  });

  if (matchingItem) { 
    matchingItem.quantity += 1;  //updating cart quantity 
  }
  else { 
    cart.push({ 
      productId: productId, 
      quantity: 1
    }); //
  }
} 


