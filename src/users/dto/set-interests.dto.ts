import { IsArray, IsUUID } from 'class-validator';

export class SetInterestsDto {
  @IsArray()
  @IsUUID('4', { each: true })
  interestIds: string[];
}
