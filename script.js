const cards = document.querySelector("#cards")
const addBtn = document.querySelector("#addBtn");
const hidden = document.querySelector("#hidden");
const submitBtn = document.querySelector("#submitBtn");

addBtn.addEventListener("click", () => {
  hidden.style.display = "block"
})
submitBtn.addEventListener("click", (event) => {
  addBookToLibrary()
  event.preventDefault()
})

const myLibrary = [];

let id = 0;
let total = 0;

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

  console.log(title);
  console.log(author);
  console.log(pages);
  console.log(status);
  newBook = new Book(title, author, pages, status, id);

  myLibrary.push(newBook);
  createCard(newBook)

}

//create a createCard funtion and pass event as a parameter
// create a div that will wrap the card, give it a class/div card , get its id and lastly append it into cards
//inside the card display the title, author, pages and status : for each of these create a paragraph element , add class to it

function createCard(e){
  let card = document.createElement("div");
  card.classList.add("card")
  card.id = `${e.id}`;
  cards.appendChild(card);
   console.log(card)

  let title = document.createElement("p")
  title.classList.add("card-title")
  title.innerHTML = `<b>Title: </b>` + `<i>` + `${e.title}`
  card.appendChild(title)

  let author = document.createElement("p")
  author.classList.add("card-author")
  author.innerHTML = `<b>Author: </b>` + `<i>` + `${e.author}`
  card.appendChild(author)

  let pages = document.createElement("p")
  pages.classList.add("card-pages")
  pages.innerHTML = `<b>Number Of Pages: </b>` + `<i>` + `${e.pages}`
  card.appendChild(pages)

  let statusBtn = document.createElement("button");
  statusBtn.classList.add("card-statusBtn");
  statusBtn.innerHTML = `Read`;
  card.appendChild(statusBtn);

  if(e.status){
    statusBtn.style.backgroundColor = "green";
    statusBtn.style.borderRadius = "5px"
    statusBtn.innerHTML = `Status: Read`;
  }else{
    statusBtn.style.backgroundColor = "red";
    statusBtn.innerHTML = `Status: ` + `Not Read`;
  }

  let removeBtn = document.createElement("button");
  removeBtn.classList.add("remove");
  removeBtn.id = id;
  removeBtn.innerHTML = "Remove Book";
  card.appendChild(removeBtn)
  
  if(e.status.checked){
    removeBtn.classList.add("checked");
  }else{
    removeBtn.classList.add("unchecked")
  }

}

 
document.addEventListener("click", function(e){
    const target = e.target.closest(".card-status")
    console.log(target)
    console.log(e)

    if(target){
      if(target.innerHTML === `Read`){
        target.innerHTML = "Not Read";
        target.style.backgroundColor = "red";
       // newBook.status === false;
      }else{
        target.innerHTML = "Read";
        target.style.backgroundColor = "green"
        //newBook.status === true
      }
    }

})

document.addEventListener('click',function(e){
    const target = e.target.closest('.remove');
    if (target)
        {
            myLibrary.forEach((e,i)=> {
                if(e.id==target.id)
                        myLibrary.splice(i,1);                     
                        
            })
            removeCard(target.id);     
        } 
    
})

function removeCard(index) {
    let cardsArray = document.querySelectorAll('.card');
    
    cardsArray.forEach((e,i) => {
        if (e.id===index)
            cards.removeChild(e);
    })    
    
    removeTotal();
     console.log(myLibrary); 
    
}

function addTotal () {
    total++;
    document.getElementById("total").innerHTML=total;
}

function removeTotal () {
    if(total>0) 
        {
          total--;
          document.getElementById("total").innerHTML=total;  
        }
    
}