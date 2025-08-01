export interface Book {
  id: number;
  title: string;
  author: string;
}

export interface BooksState {
  books: Book[];
}
