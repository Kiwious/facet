import { Public } from '@nestjs/authentication';
import { Query, Resolver } from '@nestjs/graphql';
@Resolver()
export class AppResolver {
  @Public()
  @Query(() => String)
  health() {
    return 'ok';
  }
}
