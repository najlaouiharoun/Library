const library = []


displayBooks = function (library) {
    const content = document.querySelector(".content")
    content.replaceChildren()

    for (book of library){
        console.log(book)
        console.log(book.title)

        
        const card = document.createElement("div")
        const deleteButton = document.createElement('button')


        card.classList.add("card")

        const title = card.appendChild(createDisplay("h3", book.title))
        const author =card.appendChild(createDisplay("p", book.author))
        const pageCount =card.appendChild(createDisplay("p", book.pages))
        const genre =card.appendChild(createDisplay("p", book.genre))
        const isRead =card.appendChild(createDisplay("p", book.isRead))

        deleteButton.innerText = "Remove book"
        deleteButton.classList.add("delete")
 

        deleteButton.dataset.indexNumber = book.id

        card.appendChild(deleteButton)
        content.appendChild(card)
        deleteButton.addEventListener("click",(event)=>{
            target=event.target
            if (target.classList.contains("delete")) {
             
                deleteBookFromLibrary(event.target.id,library)
                displayBooks(library)   
            }

        })



    }
}

function createDisplay(type, text) {
    element = document.createElement(type)
    const node = document.createTextNode(text)
    element.appendChild (node)
    return element
}

deleteBookFromLibrary = function (targetID,library) {
    let index = library.findIndex((element)=> element.id === targetID)
    library.pop(index)
}