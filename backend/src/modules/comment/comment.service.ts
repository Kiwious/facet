import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { CreateCommentInput } from './inputs/create-comment.input.js';
import { UserModel } from '../auth/models/user.model.js';

@Injectable()
export class CommentService {
  constructor(private readonly prismaService: PrismaService) {}

  async createComment(user: UserModel, input: CreateCommentInput) {
    const { content, postId } = input;

    await this.prismaService.orm.public.Comment.create({
      content,
      postId,
      userId: user.id,
    });

    return true;
  }

  async getAllCommentsByPost(postId: string) {
    const comments = await this.prismaService.orm.public.Comment.where({
      postId,
    })
      .include('user')
      .all();

    return comments;
  }
}
