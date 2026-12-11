const library = []


displayBooks = function (library) {
    const content = document.querySelector(".content")
    content.replaceChildren()

    for (book of library){
        console.log(book)
        console.log(book.title)

        
        const card = document.createElement("div")
        const deleteButton = document.createElement('button')
        const toggleButton = document.createElement('button')


        card.classList.add("card")

        card.appendChild(createDisplay("h3","title:", book.title))
        card.appendChild(createDisplay("p","author:", book.author))
        card.appendChild(createDisplay("p","pages: ", book.pages))
        card.appendChild(createDisplay("p","genre: ", book.genre))
        card.appendChild(createDisplay("p","read:", book.isRead))

        deleteButton.innerText = "Remove book"
        deleteButton.classList.add("delete")
        deleteButton.dataset.indexNumber = book.id

        toggleButton.innerText = "toggle status"
        toggleButton.classList.add("toggleRead")
        toggleButton.dataset.indexNumber = book.id

        card.appendChild(toggleButton)
        card.appendChild(deleteButton)
        content.appendChild(card)
        
        deleteButton.addEventListener("click",deleteEvent)
        toggleButton.addEventListener("click",toggleReadEvent)


    }
}

function createDisplay(type, message,content) {
    element = document.createElement(type)
    const node = document.createTextNode(`${message} ${content}`)
    element.appendChild (node)
    return element
}

deleteBookFromLibrary = function (targetID,library) {
    let index = library.findIndex((element)=> element.id === targetID)
    library.pop(index)
}

toggleBookReadFromLibrary = function (targetID,library) {
    let index = library.findIndex((element)=> element.id === targetID)    
    library[index].setRead()
}