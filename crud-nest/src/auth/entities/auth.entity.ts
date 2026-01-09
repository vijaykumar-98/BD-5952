import { Exclude } from 'class-transformer';
import {Entity,Column, PrimaryGeneratedColumn, BeforeInsert} from 'typeorm'
import * as bcrypt from 'bcrypt';

@Entity('registerusers')
export class Auth {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({unique: true, nullable: false, length: 50})
    email: string;

    @Column()
    @Exclude()
    password: string;

    @BeforeInsert()
  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10); 
    }
  }


}
