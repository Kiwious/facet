import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { CreateCommentInput } from './inputs/create-comment.input.js';
import { UserModel } from '../auth/models/user.model.js';

@Injectable()
export class CommentService {
  constructor(private readonly prismaService: PrismaService) {}

  async createComment(user: UserModel, input: CreateCommentInput) {
    const { content, parentId } = input;
    let { postId } = input;

    // A reply belongs to its parent's post, whatever postId the client sent.
    if (parentId) {
      const parent = await this.prismaService.orm.public.Comment.whereUnique({
        id: parentId,
      }).first();
      if (!parent?.postId) {
        throw new NotFoundException('Parent comment not found');
      }
      postId = parent.postId;
    }

    await this.prismaService.orm.public.Comment.create({
      content,
      postId,
      parentId,
      userId: user.id,
    });

    return true;
  }

  async getAllCommentsByPost(postId: string, limit?: number) {
    const query = this.prismaService.orm.public.Comment.where({ postId, parentId: null })
      .include('user')
      .include('replies', (r) => r.include('user'));

    return limit === undefined ? query.all() : query.limit(limit).all();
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
