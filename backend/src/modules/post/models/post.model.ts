import { Field, ObjectType } from '@nestjs/graphql';
import { UserModel } from '../../auth/models/user.model.js';
import { CommentModel } from '../../comment/models/comment.model.js';

@ObjectType()
export class PostModel {
  @Field(() => String)
  id: string;

  @Field(() => String)
  title: string;

  @Field(() => String)
  content: string;

  @Field(() => UserModel)
  user: UserModel;

  @Field(() => [CommentModel])
  comments: CommentModel[];

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
