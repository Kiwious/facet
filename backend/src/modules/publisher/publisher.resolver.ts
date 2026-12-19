import { Args, Query, Resolver } from '@nestjs/graphql';
import { PublisherService } from './publisher.service.js';
import { PublisherModel } from './models/publisher.model.js';
import { Public } from '@nestjs/authentication';
import { PostModel } from '../post/models/post.model.js';

@Resolver('Publisher')
export class PublisherResolver {
  constructor(private readonly publisherService: PublisherService) {}

  @Public()
  @Query(() => PublisherModel, { name: 'getPublisherById' })
  async getPublisherById(@Args('id') id: string) {
    return this.publisherService.getPublisherById(id);
  }

  @Public()
  @Query(() => [PostModel], { name: 'getPostsByPublisher' })
  async getPostsByPublisher(@Args('id') id: string) {
    return this.publisherService.getPostsByPublisher(id);
  }
}
