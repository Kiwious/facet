import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { CreateCommentInput } from './inputs/create-comment.input.js';
import { UserModel } from '../auth/models/user.model.js';

@Injectable()
export class CommentService {
  constructor(private readonly prismaService: PrismaService) {}

  async createComment(user: UserModel, input: CreateCommentInput) {
    const { content, postId, parentId } = input;

    await this.prismaService.orm.public.Comment.create({
      content,
      postId: parentId ? null : postId,
      parentId,
      userId: user.id,
    });

    return true;
  }

  async getAllCommentsByPost(postId: string) {
    const comments = await this.prismaService.orm.public.Comment.where({
      postId,
    })
      .include('user')
      .include('replies', (r) => r.include('user'))
      .all();

    return comments;
  }

  async getComment(id: string) {
    const comment = await this.prismaService.orm.public.Comment.whereUnique({
      id,
    })
      .include('replies', (reply) => reply.include('user'))
      .include('user')
      .first();

    if (!comment) {
      throw new NotFoundException('Comment not found');
    }

    return comment;
  }
}
