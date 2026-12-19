import { join } from 'node:path';
import { Module } from '@nestjs/common';
import type { Request, Response } from 'express';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { AppResolver } from './app.resolver.js';
import { RedisModule } from './core/redis/redis.module.js';
import { PrismaModule } from './core/prisma/prisma.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { PostModule } from './modules/post/post.module.js';
import { CommentModule } from './modules/comment/comment.module.js';
import { LikeModule } from './modules/like/like.module.js';
import { ScheduleModule } from '@nestjs/schedule';
import { CronModule } from './modules/cron/cron.module.js';
import { PublisherModule } from './modules/publisher/publisher.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '../.env',
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      graphiql: false,
      plugins: [ApolloServerPluginLandingPageLocalDefault()],
      context: ({ req, res }: { req: Request; res: Response }) => ({
        req,
        res,
      }),
    }),
    ScheduleModule.forRoot(),
    PrismaModule,
    RedisModule,
    AuthModule,
    PostModule,
    CommentModule,
    LikeModule,
    CronModule,
    PublisherModule,
  ],
  providers: [AppResolver],
})
export class AppModule {}
