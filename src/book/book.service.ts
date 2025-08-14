import { Injectable } from '@nestjs/common';
import { Book } from './entities/book.entity';
import { CreateBookDto } from './dto/create-book.dto';

@Injectable()
export class BookService {
  private books: Book[] = [];

  //A simple counter to generate unique ids for each new book.
  private idCounter = 1;

  //This method takes a bookDto (input data) and returns a Book.
  create(bookDto: CreateBookDto): Book {
    const newBook = { id: this.idCounter++, ...bookDto };
    //Adds the new book to the in-memory array.
    this.books.push(newBook);
    return newBook;
  }

  //Returns a list (array) of all books.
  findAll(): Book[] {
    //Simply returns the internal books array.
    return this.books;
  }

findOne(id: number): Book | undefined {
  return this.books.find(book => book.id === id);
}


  update(id: number, updateData: CreateBookDto): Book  | null{
    const bookIndex = this.books.findIndex(book => book.id === id);
    if (bookIndex === -1) return null;
    //Updates the book at the found index with new data, preserving the id.
    this.books[bookIndex] = { id, ...updateData };
    //Returns the updated book.
    return this.books[bookIndex];
  }

  remove(id: number): boolean {
    //Looks for the book's index in the array.
    const index = this.books.findIndex(book => book.id === id);
    //if not found return false
    if (index === -1) return false;
    //Removes the book from the array.
    this.books.splice(index, 1);
    return true;
  }
}
