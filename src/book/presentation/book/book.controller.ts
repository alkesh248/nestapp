import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { BookService } from 'src/book/application/book/book.service';

@UseGuards(JwtAuthGuard)
@Controller('book')
export class BookController {

    constructor(
        private readonly bookService: BookService, 
    ){}

    @Post()
    create(@Body() body: any){
        return this.bookService.create(body);
    }

    @Get()
    findAll(){
        return this.bookService.findAll();
    }

    @Get(':id')
    findOne(@Param('id')id: string){
        return this.bookService.findOne(id);
    }

    @Put(':id')
    update(@Param('id')id: string, @Body() body: any){
        return this.bookService.update(id, body)
    }

    @Delete(':id')
    delete(@Param('id')id: string){
        return this.bookService.delete(id)
    }
}
