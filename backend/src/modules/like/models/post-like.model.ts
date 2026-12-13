import { Field, ObjectType } from '@nestjs/graphql';
import { UserModel } from '../../auth/models/user.model.js';

@ObjectType()
export class PostLikeModel {
  @Field(() => UserModel)
  user: UserModel;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
