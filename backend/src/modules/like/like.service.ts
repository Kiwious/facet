import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/prisma/prisma.service.js';
import { UserModel } from '../auth/models/user.model.js';

@Injectable()
export class LikeService {
  constructor(private readonly prismaService: PrismaService) {}

  async createPostLike(userId: string, postId: string) {
    await this.prismaService.orm.public.PostLike.create({
      userId,
      postId,
    });

    return true;
  }

  async removePostLike(userId: string, postId: string) {
    await this.prismaService.orm.public.PostLike.whereUnique({
      userId,
      postId,
    }).delete();

    return true;
  }
}
