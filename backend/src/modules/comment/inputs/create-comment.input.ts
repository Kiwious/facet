import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

@InputType()
export class CreateCommentInput {
  @Field(() => String)
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  postId: string;

  @Field(() => String)
  @IsString()
  @IsNotEmpty()
  content: string;
}
