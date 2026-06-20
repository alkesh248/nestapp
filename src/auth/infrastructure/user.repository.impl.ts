import { Injectable } from "@nestjs/common";
import { UserRepository } from "../domain/user.repository";
import { InjectModel } from "@nestjs/mongoose";
import { UserDocument } from "./user.schema";
import { Model } from "mongoose";
import { User } from "../domain/user.entity";



@Injectable()
export class MongoUserRepository implements UserRepository{

    constructor(
        @InjectModel(UserDocument.name)
        private readonly userModel: Model<UserDocument>,
    ){}

    async create(user: User): Promise<User> {
        return this.userModel.create(user);
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.userModel.findOne({email});
    }

    async findById(id: string): Promise<User | null> {
        return this.userModel.findById(id);
    }
}