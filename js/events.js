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


form.addEventListener("submit",(event)=>{
    event.preventDefault();
    if (isRead.checked) {
        const book = new Book(title?.value,author?.value,pages?.value,genre?.value,"yes") 
        book.addBookToLibrary(library)
        formDialog.close()
        displayBooks(library)
    } else{
        const book = new Book(title?.value,author?.value,pages?.value,genre?.value,"no")
        book.addBookToLibrary(library)
        formDialog.close()
        displayBooks(library)
    }
})

const deleteEvent = (event)=>{
                deleteBookFromLibrary(event.target.dataset.indexNumber,library)
                displayBooks(library)   

        }

const toggleReadEvent = (event)=>{
                toggleBookReadFromLibrary(event.target.dataset.indexNumber,library)
                displayBooks(library)   

        }
