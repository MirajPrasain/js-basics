
const newbutton = document.getElementById('new-book')
const showbutton = document.getElementById('show-book')
const addbutton = document.getElementById('add-book')
const closebutton = document.getElementById('cross-button')
removebutton = document.createElement('button')

const modalScreen = document.getElementById('Modal')
//Setting up modals
newbutton.addEventListener('click', () =>  { 
  modalScreen.style.display = 'flex';
})


const myLibrary = [];
class Book { 

  constructor(name, author, genre, date) { 
    this.name = name; 
    this.author = author; 
    this.genre = genre; 
    this.date = date; 
  }
}
//give index to the books while declaring
function displayBooks() { 
  myLibrary.forEach( (book, i) => { 
    newbook = document.createElement('div')
    newbook.innerHTML+= `Book Name: ${book.name} <br>
                   Author: ${book.author} <br> 
                   Genre: ${book.genre} <br>
                   Date: ${book.date} <br> 
                   <button class = "removeBook" id = "remove-book" data-book-key = ${i} ">Remove Book</button>`
    document.querySelector('.bookCard').appendChild(newbook)
  }) 
}
showbutton.addEventListener('click', displayBooks)



function addBookToLibrary(event) { 
    event.preventDefault();  //to prevent defautl form submission 
    
    // Retrieve values from form inputs
    const bookName = document.getElementById('book-name').value;
    const bookAuthor = document.getElementById('book-author').value;
    const bookGenre = document.getElementById('book-genre').value;
    const bookDate = document.getElementById('book-date').value;

    // Create a new book object
    const thisBook = new Book(bookName, bookAuthor, bookGenre, bookDate);
    
    myLibrary.push(thisBook)
  

   //Added Book messafe
    addedmsg = document.createElement('p')
    addedmsg.textContent = `${bookName} has been added to the Library`
    document.querySelector('.modalContent').appendChild(addedmsg)

    console.log(myLibrary);
    document.getElementById('book-form').reset(); 

    
}
addbutton.addEventListener('click', addBookToLibrary)

//Closing addbook screen
closebutton.addEventListener('click', () => { 
  modalScreen.style.display = 'none'; 
})



const bookCard = document.getElementById('book-card') //this is where the books are displayed.
bookCard.addEventListener('click', (event) => { 
  const removeButton = event.target;
  if (removeButton.classList.contains('removeBook')) { 
    const bookKey = parseInt(removeButton.dataset.bookKey, 10); // Get the unique book key from the button. 10 is to signify base
    
    // Remove the book from the DOM
    const bookToRemove = removeButton.parentElement;
    bookToRemove.remove();
    
    // Remove the book from the myLibrary array using the bookKey (index)
    myLibrary.splice(bookKey, 1);
    console.log('Updated library:', myLibrary);
    
    // Refresh the book display
  }
});
