const library = []


displayBooks = function (library) {
    const content = document.querySelector(".content")
    content.replaceChildren()

    for (book of library){
        console.log(book)
        console.log(book.title)

        
        const card = document.createElement("div")
        const title = document.createElement("h3")
        const author = document.createElement("p")
        const pageCount = document.createElement("p")
        const genre = document.createElement("p")
        const isRead = document.createElement("p")

        card.classList.add("card")




        card.appendChild(appendText(title, book.title))
        card.appendChild(appendText(author, book.author))
        card.appendChild(appendText(pageCount, book.pages))
        card.appendChild(appendText(genre, book.genre))
        card.appendChild(appendText(isRead, book.isRead))
        content.appendChild(card)




    }
}

function appendText(element, text) {
    const node = document.createTextNode(text)
    element.appendChild (node)
    return element
}