function Book(title,author,pages,genre,isRead) {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id  = crypto.randomUUID()
    this.title = title
    this.author = author
    this.pages = pages
    this.genre = genre
    this.isRead = isRead
}

Book.prototype.addBookToLibrary = function (library) {
    library.push(this)
}

Book.prototype.setRead = function () {
    if (this.isRead === "no") {
        this.isRead = "yes"
        return this.isRead
    }
    this.isRead = "no"
    return this.isRead
}
