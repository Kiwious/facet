import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { CommentService } from './comment.service.js';
import { CurrentUser, Public } from '@nestjs/authentication';
import { UserModel } from '../auth/models/user.model.js';
import { CreateCommentInput } from './inputs/create-comment.input.js';
import { CommentModel } from './models/comment.model.js';

@Resolver('Comment')
export class CommentResolver {
  constructor(private readonly commentService: CommentService) {}

  @Mutation(() => Boolean, { name: 'createComment' })
  async createComment(
    @CurrentUser() user: UserModel,
    @Args('data') input: CreateCommentInput,
  ) {
    return this.commentService.createComment(user, input);
  }

  @Public()
  @Query(() => [CommentModel], { name: 'getAllCommentsByPost' })
  async getAllCommentsByPost(
    @Args('postId') postId: string,
    @Args('limit', { type: () => Int, nullable: true }) limit?: number,
  ) {
    return this.commentService.getAllCommentsByPost(postId, limit);
  }

  @Public()
  @Query(() => CommentModel, { name: 'getComment' })
  async getComment(@Args('id') id: string) {
    return this.commentService.getComment(id);
  }
}
