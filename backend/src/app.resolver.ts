import { Query, Resolver } from '@nestjs/graphql';

// GraphQL refuses to start without at least one Query.
@Resolver()
export class AppResolver {
  @Query(() => String)
  health() {
    return 'ok';
  }
}
