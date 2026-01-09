import { Body, Param, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCrudDTO } from './dto/create-crud.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/crud.entity';

export interface CreateUserDTO {
  id: number;
  name: string;
  age: number;
}

@Injectable()
export class CrudService {

  constructor(
    @InjectRepository(User) private UserRepository: Repository<User>,
  ) {}

  async getAll() {
    try {
      return this.UserRepository.find();
    } catch (err) {
      console.log(err);
    }
  }

  async createUser(body: CreateUserDTO) {
    try {
      const user = new User();
      user.age = body.age;
      user.name = body.name;
      return await this.UserRepository.save(user);
    } catch (err) {
      console.log(err);
    }
  }

  async getUserById(id: number) {
    try {
      const user = await this.UserRepository.findOne({ where: { id } });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      return user;
    } catch (err) {
      console.log(err);
    }
  }

  async updateuser(id: number, updateUserDTO: CreateUserDTO) {
    try {
      const user = await this.UserRepository.findOne({ where: { id } });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      await this.UserRepository.update({ id }, updateUserDTO);
      return user;
    } catch (err) {
      console.log(err);
    }
  }

  async deleteUser(id: number) {
    try {
      await this.UserRepository.delete(id);
    } catch (err) {
      console.log(err);
    }
  }
}
