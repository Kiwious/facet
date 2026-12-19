import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { PostService } from '../post/post.service.js';

@Injectable()
export class PublisherService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly postService: PostService,
  ) {}

  async getPublisherById(id: string) {
    const publisher = await this.prismaService.orm.public.Publisher.whereUnique(
      { id },
    ).first();

    if (!publisher) {
      throw new NotFoundException('Publisher not found');
    }

    return publisher;
  }

  async getPostsByPublisher(id: string) {
    const posts = await this.postService.getPostsByPublisher(id);
    return posts;
  }
}
