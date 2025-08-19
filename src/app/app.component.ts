import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from './header/header.component';
import { BookService } from './book.service';
import { Book } from './book.model';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [CommonModule, FormsModule, HeaderComponent]   // ✅ no HttpClientModule here
})
export class AppComponent implements OnInit {
  books: Book[] = [];
  newBookObj: Book = { name: '', author: '', year: '', language: '' };

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.getBooksFromServer();
  }

  getBooksFromServer(): void {
    this.bookService.getBooks().subscribe((data: Book[]) => {
      this.books = data;
    });
  }

  newBook(): void {
    if (this.newBookObj.name && this.newBookObj.author && this.newBookObj.year && this.newBookObj.language) {
      this.bookService.addBook(this.newBookObj).subscribe(() => {
        this.getBooksFromServer();
        this.newBookObj = { name: '', author: '', year: '', language: '' };
      });
    }
  }
}
