import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";


@Schema()
export class BookDocument{

    @Prop({required: true})
    title: string;

    @Prop({required: true})
    author: string;

    @Prop({required: true})
    price: number;
}

export const BookSchema=SchemaFactory.createForClass(BookDocument);