import { Module } from '@nestjs/common';
import { PublisherService } from './publisher.service.js';
import { PublisherResolver } from './publisher.resolver.js';
import { PostService } from '../post/post.service.js';

@Module({
  providers: [PublisherResolver, PublisherService, PostService],
})
export class PublisherModule {}
