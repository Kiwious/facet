import { Field, InputType } from '@nestjs/graphql';
import { IsString, Length, Matches } from 'class-validator';

@InputType()
export class SignInInput {
  @Field(() => String)
  @Length(3, 32)
  @Matches(/^[a-zA-Z0-9_]+$/, {
    message: 'Username may only contain letters, numbers and _',
  })
  username: string;

  @Field(() => String)
  @IsString()
  @Length(7, 128)
  password: string;
}
