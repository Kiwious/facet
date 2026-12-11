import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { SignUpInput } from './inputs/sign-up.input.js';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { PasswordHasher, SignInService } from '@nestjs/authentication';
import { SignInInput } from './inputs/sign-in.input.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly passwordHasher: PasswordHasher,
    private readonly signInService: SignInService,
  ) {}

  async signUp(signUpInput: SignUpInput) {
    const { email, password, username } = signUpInput;

    const users = this.prismaService.orm.public.User;

    const isEmailExists = await users.whereUnique({ email }).first();
    const isUsernameExists = await users.whereUnique({ username }).first();

    if (isEmailExists || isUsernameExists) {
      throw new ConflictException('Username or E-Mail already exists');
    }

    const user = await users.create({
      email,
      username,
      password: await this.passwordHasher.hash(password),
    });

    await this.signInService.signIn(user.id, { method: 'password' });

    return true;
  }

  async signIn(signInInput: SignInInput) {
    const { password, username } = signInInput;

    const user = await this.prismaService.orm.public.User.whereUnique({
      username,
    }).first();

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isValidPassword = await this.passwordHasher.verify(
      password,
      user.password,
    );

    if (!isValidPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    await this.signInService.signIn(user.id, { method: 'password' });

    return true;
  }

  async signOut() {
    await this.signInService.signOut();
  }
}
