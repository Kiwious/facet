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
      .include('publisher')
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
      .include('publisher')
      .include('comments', (comment) => comment.include('user'))
      .include('likes', (like) => like.include('user'))
      .all();

    return posts;
  }

  async getPostsByPublisher(publisherId: string) {
    const posts = await this.prismaService.orm.public.Post.where({
      publisherId,
    }).all();

    return posts;
  }

  async getAllPosts() {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const posts = await this.prismaService.orm.public.Post.where((post) =>
      post.createdAt.gte(oneDayAgo),
    )
      .include('user')
      .include('publisher')
      .include('comments', (comment) => comment.include('user'))
      .include('likes', (like) => like.include('user'))
      .orderBy((_post, { fns }) =>
        fns.raw`random()`.returns('pg/float8@1').asc(),
      )
      .limit(20)
      .all();
    return posts;
  }
}
