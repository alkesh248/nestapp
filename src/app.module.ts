import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
import { BookModule } from './book/book.module';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';

@Module({
  imports:[MongooseModule.forRoot(
    'mongodb://127.0.0.1:27017/books_db',
  ),
    BookModule,
    AuthModule,
],
})
export class AppModule {}
