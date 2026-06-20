import { Injectable } from "@nestjs/common";
import { BookRepository } from "../domain/book.repository";
import { InjectModel } from "@nestjs/mongoose";
import { BookDocument } from "./book.schema";
import { Model } from "mongoose";
import { Book } from "../domain/book.entity";


@Injectable()
export class MongoBookRepository implements BookRepository{

    constructor(
        @InjectModel(BookDocument.name)
        private readonly bookModel: Model<BookDocument>,
    ){}
    create(book: Book): Promise<Book> {
        return this.bookModel.create(book);
    }
    findAll(): Promise<Book[]> {
        return this.bookModel.find();
    }
    findOne(id: string): Promise<Book | null> {
        return this.bookModel.findById(id);
    }
    update(id: string, book: Partial<Book>): Promise<Book | null> {
        return this.bookModel.findByIdAndUpdate(id, book, {new: true});
    }
    delete(id: string): Promise<void> {
        return this.bookModel.findByIdAndDelete(id);
    }
}