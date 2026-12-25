import { Field, Int, ObjectType } from '@nestjs/graphql';
import { UserModel } from '../../auth/models/user.model.js';
import { CommentModel } from '../../comment/models/comment.model.js';
import { PostLikeModel } from '../../like/models/post-like.model.js';
import { PublisherModel } from '../../publisher/models/publisher.model.js';

@ObjectType()
export class PostModel {
  @Field(() => String)
  id: string;

  @Field(() => String)
  title: string;

  @Field(() => String)
  content: string;

  @Field(() => String, { nullable: true })
  imageUrl: string | null;

  @Field(() => UserModel, { nullable: true })
  user: UserModel | null;

  @Field(() => PublisherModel, { nullable: true })
  publisher: PublisherModel | null;

  @Field(() => [PostLikeModel])
  likes: PostLikeModel[];

  @Field(() => [CommentModel])
  comments: CommentModel[];

  @Field(() => Int)
  commentCount: number;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
