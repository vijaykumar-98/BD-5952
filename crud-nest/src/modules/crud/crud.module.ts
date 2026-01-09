import { CrudController } from './crud.controller';
import { CrudService } from './crud.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import {User} from './entities/crud.entity'
import { Module, NestModule, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { JwtMiddleware } from 'src/middlewares/jwt.middleware';




@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [CrudController],
  providers: [CrudService]
})
export class CrudModule {}
