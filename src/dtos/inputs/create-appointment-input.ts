import { InputType, Field, GraphQLISODateTime } from "type-graphql";

@InputType()
export class CreateAppointmentInput {
  @Field(() => String)
  customerId!: string;

  @Field(() => GraphQLISODateTime)
  startAt!: Date;

  @Field(() => GraphQLISODateTime)
  endAt!: Date;
}
