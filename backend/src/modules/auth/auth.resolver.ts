import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service.js';
import { SignUpInput } from './inputs/sign-up.input.js';
import { SignInInput } from './inputs/sign-in.input.js';
import { CurrentUser, Public } from '@nestjs/authentication';
import { UserModel } from './models/user.model.js';

@Resolver('Auth')
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Mutation(() => Boolean, { name: 'signUp' })
  async signUp(@Args('data') input: SignUpInput) {
    return this.authService.signUp(input);
  }

  @Public()
  @Mutation(() => Boolean, { name: 'signIn' })
  async signIn(@Args('data') input: SignInInput) {
    return this.authService.signIn(input);
  }

  @Mutation(() => Boolean, { name: 'signOut' })
  async signOut() {
    return this.authService.signOut().then(() => true);
  }

  @Query(() => UserModel, { name: 'me' })
  async me(@CurrentUser() user: UserModel) {
    return user;
  }
}
