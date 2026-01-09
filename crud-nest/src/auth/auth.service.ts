import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Auth } from './entities/auth.entity';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Auth) private authRepository: Repository<Auth>,
    private jwtService: JwtService,
  ) {}
  async create(createAuthDto: CreateAuthDto) {
    try {
      const user = new Auth();
      user.email = createAuthDto.email;
      user.password = createAuthDto.password;
      return await this.authRepository.save(user);
    } catch (err) {
      console.log(err);
    }
  }

  async login(createAuthDto: CreateAuthDto) {
    try {
      const email = createAuthDto.email;
      const user = await this.authRepository.findOne({ where: { email } });

      if (!user) {
        throw new NotFoundException('user not found with this email');
      }

      const isVerified = bcrypt.compare(createAuthDto.password, user?.password);

      if (!isVerified) {
        throw new NotFoundException('Invalid credentias');
      }

      const payload = { email: user.email };
      return {
        message: 'login success',
        access_token: await this.jwtService.signAsync(payload),
      };
    } catch (err) {
      console.log(err);
    }
  }
}
