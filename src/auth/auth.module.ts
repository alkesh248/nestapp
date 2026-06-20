import { Controller, Module } from '@nestjs/common';
import { AuthService } from './application/auth/auth.service';
import { AuthController } from './presentation/auth/auth.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { UserDocument, UserSchema } from './infrastructure/user.schema';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
import { MongoUserRepository } from './infrastructure/user.repository.impl';

@Module({
  
  imports:[MongooseModule.forFeature([
    {
      name:UserDocument.name,
      schema:UserSchema,
    },
  ]),
  JwtModule.register({
    secret: 'secret123',
    signOptions: {
      expiresIn: '1d',
    },
  }),
],

controllers: [AuthController],

providers: [AuthService, JwtStrategy, {provide:'USER_REPOSITORY', useClass: MongoUserRepository,},],

exports: [AuthService],

})
export class AuthModule {}
