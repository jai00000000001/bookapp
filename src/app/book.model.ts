export interface Book {
  id?: number;        // optional, since json-server auto-generates it
  name: string;
  author: string;
  year: string;
  language: string;
}
