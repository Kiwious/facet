import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
import { CreateUserInput } from './inputs/create-user.input.js';

@Injectable()
export class UserService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(input: CreateUserInput) {
    const { email, username } = input;

    const isEmailExists = await this.prismaService.orm.public.User.whereUnique({
      email,
    }).first();

    const usernameExists = await this.prismaService.orm.public.User.whereUnique(
      {
        username,
      },
    ).first();

    if (isEmailExists) {
      throw new ConflictException('User with this E-Mail already exists.');
    }

    if (usernameExists) {
      throw new ConflictException('User with this username already exists.');
    }

    await this.prismaService.orm.public.User.create(input);

    return true;
  }

  async findAll() {
    return await this.prismaService.orm.public.User.all();
  }

  async find(id: string) {
    const user = await this.prismaService.orm.public.User.whereUnique({
      id,
    }).first();

    if (!user) {
      throw new NotFoundException('User not found.');
    }

    return user;
  }
}
