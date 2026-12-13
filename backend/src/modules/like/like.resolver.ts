import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { LikeService } from './like.service.js';
import { CurrentUser } from '@nestjs/authentication';

@Resolver('Like')
export class LikeResolver {
  constructor(private readonly likeService: LikeService) {}

  @Mutation(() => Boolean, { name: 'createPostLike' })
  async createPostLike(
    @CurrentUser('id') userId: string,
    @Args('postId') postId: string,
  ) {
    return this.likeService.createPostLike(userId, postId);
  }

  @Mutation(() => Boolean, { name: 'removePostLike' })
  async removePostLike(
    @CurrentUser('id') userId: string,
    @Args('postId') postId: string,
  ) {
    return this.likeService.removePostLike(userId, postId);
  }
}
