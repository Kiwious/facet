import { Field, ID, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class PublisherModel {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  name: string;

  @Field(() => String)
  link: string;

  @Field(() => String, { nullable: true })
  imageUrl: string | null;

  @Field(() => String, { nullable: true })
  bannerUrl: string | null;
}
