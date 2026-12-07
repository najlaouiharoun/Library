const library = []

addBookToLibrary = function (library) {
    const book = new Book("me","myself","95","comedy","no");
    library.push(book)
}

displayBooks = function (library) {
    for (book of library){
        console.log(book)
        console.log(book.title)

        const content = document.getElementsByClassName("content")[0]
        const card = document.createElement("div")
        const title = document.createElement("h3")
        const author = document.createElement("p")
        const pageCount = document.createElement("p")
        const genre = document.createElement("p")
        const isread = document.createElement("p")

        card.classList.add("card")




        card.appendChild(appendText(title, book.title))
        card.appendChild(appendText(author, book.author))
        card.appendChild(appendText(pageCount, book.pageCount))
        card.appendChild(appendText(genre, book.genre))
        card.appendChild(appendText(isread, book.isread))
        content.appendChild(card)




    }
}

function appendText(element, text) {
    const node = document.createTextNode(text)
    element.appendChild (node)
    return element
}