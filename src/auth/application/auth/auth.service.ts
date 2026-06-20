import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { access } from 'fs';
import { UserRepository } from 'src/auth/domain/user.repository';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    

    constructor(
    @Inject('USER_REPOSITORY')
    private readonly repository: UserRepository,

    private readonly jwtService: JwtService,
){}

    async register(body: any){
        const hashedPassword = 
        await bcrypt.hash(body.password,10);

        return this.repository.create({
            ...body,
            password: hashedPassword,
        });
    }

    async login(body: any){
        const user = await this.repository.findByEmail(body.email,);

        if (!user) {throw new UnauthorizedException('Invalid user..',)}

        const isMatch = await bcrypt.compare(body.password, user.password);

        if (!isMatch) {throw new UnauthorizedException('Invalid user..',)};

        const payload = {sub: user.id, email: user.email};

        return {access_token: this.jwtService.sign(payload)
};
    }

    async validateUser(id: string){
        return this.repository.findById(id);
    }

     
}
