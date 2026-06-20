import { Module } from '@nestjs/common';
import { BookController } from './presentation/book/book.controller';
import { BookService } from './application/book/book.service';
import { MongooseModule } from '@nestjs/mongoose';
import { BookDocument, BookSchema } from './infrastructure/book.schema';
import { MongoBookRepository } from './infrastructure/book.repository.impl';

@Module({
  imports:[MongooseModule.forFeature([
    {
    name:BookDocument.name,
    schema:BookSchema
  },
]),
],

controllers: [BookController],

providers: [BookService,
  {
    provide: 'BOOK_REPOSITORY',
    useClass: MongoBookRepository,
  },
],
})
export class BookModule {}
