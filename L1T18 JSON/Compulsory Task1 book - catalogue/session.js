/** @format */

//This would be a function to add a new book to the sessionStorage.
function addBook() {
  //Collect the values from the input field.
  let title = document.getElementById('title').value;
  let author = document.getElementById('author').value;
  let genre = document.getElementById('genre').value;
  let review = document.getElementById('review').value;

  //check to see if all fields are filled in.
  if (title === '' || author === '' || genre === '' || review === '') {
    alert('Please complete all fields');
    //this will stop the function if any fields are not completed.
    return;
  }

  //creating a book object that has the input values.
  let book = {
    title: title,
    author: author,
    genre: genre,
    review: review,
  };

  //Retrieving the current book list from the sessionStorage.
  let books = sessionStorage.getItem('books');

  //if no books are found start with an empty array
  if (books === null) {
    books = [];
  } else {
    //Convert the stored string into an array
    books = JSON.parse(books);
  }

  //Adding the new book to the array.
  books.push(book);

  //Save the update list back to the sessionStorage.
  sessionStorage.setItem('books', JSON.stringify(books));

  //clear the form fields.
  document.getElementById('title').value = '';
  document.getElementById('author').value = '';
  document.getElementById('genre').value = '';
  document.getElementById('review').value = '';

  alert('book added');
}

//This function will display the saved books on the bookList.html 'file'.
function displayBooks() {
  //Find the list element in the html."bookList"
  let list = document.getElementById('bookList');

  //Getting the books from the session storage.
  let books = sessionStorage.getItem('books');

  //if no books are stored, used an empty list.
  if (books === null) {
    books = [];
  } else {
    //convert the stored string back into an array
    books = JSON.parse(books);
  }

  //clear the current list to avoid duplicates.
  list.innerHTML = '';

  //Looping through the books to display each one.
  for (let i = 0; i < books.length; i++) {
    let book = books[i];

    //create a list item for each book.
    let item = document.createElement('li');

    //Add book details inside the list items.
    item.innerHTML =
      'Title: ' +
      book.title +
      '<br>' +
      'Author: ' +
      book.author +
      '<br>' +
      'Genre: ' +
      book.genre +
      '<br>' +
      'Review: ' +
      book.review +
      '<br>' +
      //Delete book
      "<button onclick='deleteBook(" +
      i +
      ")'>Delete</button>" +
      "<button onclick='editBook(" +
      i +
      ")'>Edit</button>";

    //Adding the list items to the <ul>
    list.appendChild(item);
  }
}

//Creating a function that will delete a book from the session storage.
function deleteBook(indexToDelete) {
  //Get the current list of books.
  let books = JSON.parse(sessionStorage.getItem('books'));

  //Create a new list that will leave out the deleted book.
  let updatedBooks = [];

  //use a loop function to loop through the book list.
  for (let i = 0; i < books.length; i++) {
    if (i !== indexToDelete) {
      //Keep all books except the one to removed.
      updatedBooks.push(books[i]);
    }
  }

  //Save the new list back to the storage session.
  sessionStorage.setItem('books', JSON.stringify(updatedBooks));

  //Display the book list
  displayBooks();
}

//Creating a function that will edit a book from the session storage.
function editBook(indexToEdit) {
  //Get the current list of books.
  let books = JSON.parse(sessionStorage.getItem('books'));

  //get the book to edit
  let book = books[indexToEdit];

  //Allow user to update each section.
  let newTitle = prompt('Edit book title:', book.title);
  let newAuthor = prompt('Edit book author:', book.author);
  let newGenre = prompt('Edit book genre:', book.genre);
  let newReview = prompt('Edit book review:', book.review);

  //Check if all fields were completed.
  if (newTitle && newAuthor && newGenre && newReview) {
    //Update the book
    books[indexToEdit] = {
      title: newTitle,
      author: newAuthor,
      genre: newGenre,
      review: newReview,
    };

    //save the changes to session storage.
    sessionStorage.setItem('books', JSON.stringify(books));

    //show the updated list
    displayBooks();
  } else {
    alert('Edit cancelled or incomplete');
  }
}
