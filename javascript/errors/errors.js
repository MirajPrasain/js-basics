
//if divided by zero, throw error.

function divide_numbers(a,b) { 
  if  (b === 0) { 
    throw new mathError("Cannot Divide by zero")
  }

  return a/b

}


try { 
  divide_numbers(5,0) 
  divide_numbers(10,0) //gets skipped
}

catch(thiserror) { 
  console.log(thiserror.name)
  console.log(thiserror.message)
  console.log(thiserror.stack)

}
//catch error using try catch. implement the error generating code inside try 
