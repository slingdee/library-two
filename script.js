const myLibrary = [];

function Book(title, author, pages, status){
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.status = status;
  this.id = id
}

function addBookToLibrary(){
  id++
  let title = document.getElementById("title").value;
  let author = document.getElementById("author").value;
  let pages = document.getElementById("pages").value;
  let status = document.getElementById("status").value;

  newBook = new Book(title, author, pages, status, id);

  myLibrary.push(newBook);
  createCard(newBook)

}



