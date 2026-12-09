const showButton = document.getElementById("showDialog")
const submitButton = document.getElementById("submitButton")
const title = document.getElementById("title")
const genre = document.getElementById("genre")
const author = document.getElementById("author")
const pages = document.getElementById("pages")
const isRead = document.getElementById("isRead")
const cofirmbtn = document.getElementById("confirmbtn")
const formDialog = document.getElementById("formSpace")
const form = document.querySelector("form")

showButton.addEventListener("click", ()=>{formDialog.showModal()}
)

submitButton.addEventListener("click",(event)=>{
    const book = new Book(title?.value,author?.value,pages?.value,genre?.value,isRead?.value)
    book.addBookToLibrary(library)
    formDialog.close()
    displayBooks(library)
})

form.addEventListener("submit",(event)=>{
    event.preventDefault();
})