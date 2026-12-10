const showButton = document.querySelector(".showDialog")
const submitButton = document.querySelector(".submitButton")
const deleteButton = document.querySelector(".deleteButton")
const title = document.querySelector(".title")
const genre = document.querySelector(".genre")
const author = document.querySelector(".author")
const pages = document.querySelector(".pages")
const isRead = document.querySelector(".isRead")
const cofirmbtn = document.querySelector(".confirmbtn")
const formDialog = document.querySelector(".formSpace")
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

