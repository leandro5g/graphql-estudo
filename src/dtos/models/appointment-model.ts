import { ObjectType, Field, GraphQLISODateTime } from "type-graphql";

@ObjectType()
export class Appointment {
  @Field(() => GraphQLISODateTime)
  startAt: Date;

  @Field(() => GraphQLISODateTime)
  endAt: Date;
}