import { Book } from "./book.entity";

export interface BookRepository{

    create(book: Book):Promise<Book>;

    findAll():Promise<Book[]>;

    findOne(id: string):Promise<Book | null>

    update(id: string, book: Partial<Book>,):Promise<Book | null>;

    delete(id: string):Promise<void>;
}