export const a=50

export function listBooks(bookId) {
    console.log("book id is=",bookId);
}

export class Book{
    name;
    author;
    constructor(name,author){
        this.name=name;
        this.author=author;
    }
    showDetails(){
        console.log(this.name+" "+this.author);
    }
}
