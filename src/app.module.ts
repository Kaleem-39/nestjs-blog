import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PostsModule } from './posts/posts.module';
import { AuthModule } from './auth/auth.module';
import { AuthController } from './auth/auth.controller';
import {TypeOrmModule} from "@nestjs/typeorm";
import { User } from './users/user.entity';
@Module({
  imports: [UsersModule, PostsModule, AuthModule ,
    TypeOrmModule.forRootAsync({
    imports:[],
    inject:[],
    useFactory:() => ({
    type: 'postgres',
    entities:[User],
    synchronize: true,
    port: 5432,
    host: 'localhost',
    username: 'postgres',
    password: 'kaleem',
    database:'nestjs-blog'

    }),
   
  }),

  ],
  controllers: [AppController, AuthController],
  providers: [AppService],
})
export class AppModule {}
