import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { PostService } from './post.service.js';
import { CreatePostInput } from './inputs/create-post.input.js';
import { CurrentUser, Public } from '@nestjs/authentication';
import { UserModel } from '../auth/models/user.model.js';
import { PostModel } from './models/post.model.js';

@Resolver('Post')
export class PostResolver {
  constructor(private readonly postService: PostService) {}

  @Mutation(() => Boolean, { name: 'createPost' })
  async createPost(
    @CurrentUser() user: UserModel,
    @Args('data') input: CreatePostInput,
  ) {
    return this.postService.createPost(user, input);
  }

  @Public()
  @Query(() => PostModel, { name: 'getPostById' })
  async getPostById(@Args('id') id: string) {
    return this.postService.getPostById(id);
  }

  @Public()
  @Query(() => [PostModel], { name: 'getPostsByUser' })
  async getPostsByUser(@Args('userId') userId: string) {
    return this.postService.getPostsByUser(userId);
  }

  @Public()
  @Query(() => [PostModel], { name: 'getAllPosts' })
  async getAllPosts() {
    return this.postService.getAllPosts();
  }
}
