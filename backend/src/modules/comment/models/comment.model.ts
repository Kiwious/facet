import { Field, ID, ObjectType } from '@nestjs/graphql';
import { UserModel } from '../../auth/models/user.model.js';
import { IsOptional, IsUUID } from 'class-validator';

@ObjectType()
export class CommentModel {
  @Field(() => String)
  id: string;

  @Field(() => String)
  content: string;

  @Field(() => UserModel)
  user: UserModel;

  @Field(() => ID, { nullable: true })
  @IsOptional()
  @IsUUID()
  parentId?: string;

  @Field(() => [CommentModel])
  replies: CommentModel[];

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
