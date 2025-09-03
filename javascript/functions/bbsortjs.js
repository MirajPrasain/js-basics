//Input = unsorted array

let array1 = [90,32,54,75,23,46,12]

//(90,32), (32, 54), 

let array_input = document.querySelector(".array-input")


array_input.addEventListener( "keydown", activatesort) 
  
  function activatesort(event)  { 
  if (event.key === "Enter") { 


    let this_array = array_input.value.split(",").map(Number)
    

    function bubblesort(array) { 
      let temp = 0 
      let n = array.length;
      for (let i =0;  i < n; i ++) { 
        for (let j = 0; j< n - 1; j ++) { 
          if (array[j]>array[j+1]) { 
            temp = array[j]
            array[j] = array[j+1]
            array [j+1] = temp  }
          }
        }
        return array
      }

    bubblesort(this_array)
    document.querySelector(".array-result").innerHTML = this_array

  }
}

//output  = [12,23,32,46,54,75,92]

