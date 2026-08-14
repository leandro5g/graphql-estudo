import { ObjectType, Field } from "type-graphql";

@ObjectType()
export class Customer {
  @Field(() => String)
  name!: string;
}