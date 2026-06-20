import { Inject, Injectable } from '@nestjs/common';
import { BookRepository } from 'src/book/domain/book.repository';

@Injectable()
export class BookService {

    constructor(
        @Inject('BOOK_REPOSITORY')
        private readonly repository: BookRepository,
    ){}

    create(book: any){
        return this.repository.create(book);
    }

    findAll(){
        return this.repository.findAll();
    }

    findOne(id: string){
        return this.repository.findOne(id);
    }

    update(id: string, book: any){
        return this.repository.update(id, book,);
    }

    delete(id: string){
        return this.repository.delete(id);
    }
    


}
