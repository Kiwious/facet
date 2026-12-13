import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { CreatePostInput } from './inputs/create-post.input.js';
import { UserModel } from '../auth/models/user.model.js';

@Injectable()
export class PostService {
  constructor(private readonly prismaService: PrismaService) {}

  async createPost(user: UserModel, input: CreatePostInput) {
    const { content, title } = input;

    await this.prismaService.orm.public.Post.create({
      userId: user.id,
      content,
      title,
    });

    return true;
  }

  async getPostById(id: string) {
    const post = await this.prismaService.orm.public.Post.whereUnique({
      id,
    })
      .include('user')
      .include('comments', (comment) => comment.include('user'))
      .include('likes', (like) => like.include('user'))
      .first();

    if (!post) {
      throw new NotFoundException('Post not found');
    }

    return post;
  }

  async getPostsByUser(userId: string) {
    const posts = await this.prismaService.orm.public.Post.where({
      userId,
    })
      .include('user')
      .include('comments', (comment) => comment.include('user'))
      .include('likes', (like) => like.include('user'))
      .all();

    if (!posts) {
      throw new NotFoundException('Post not found');
    }

    return posts;
  }

  async getAllPosts() {
    const posts = await this.prismaService.orm.public.Post.include('user')
      .include('comments', (comment) => comment.include('user'))
      .include('likes', (like) => like.include('user'))
      .all();
    return posts;
  }
}
