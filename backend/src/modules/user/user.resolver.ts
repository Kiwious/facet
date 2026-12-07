import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UserService } from './user.service.js';
import { CreateUserInput } from './inputs/create-user.input.js';
import { UserModel } from './models/user.model.js';

@Resolver('User')
export class UserResolver {
  constructor(private readonly userService: UserService) {}

  @Mutation(() => Boolean, { name: 'createUser' })
  async createUser(@Args('data') input: CreateUserInput) {
    return await this.userService.create(input);
  }

  @Query(() => UserModel, { name: 'findUser' })
  async findUser(@Args('id') id: string) {
    return await this.userService.find(id);
  }

  @Query(() => [UserModel], { name: 'findAllUsers' })
  async findAllUsers() {
    return await this.userService.findAll();
  }
}
