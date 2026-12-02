import { IsEmail, IsIn, IsString, Matches, MaxLength, MinLength } from "class-validator";

export const consultationInterests = [
  "career",
  "marriage",
  "relationship",
  "finance",
  "general",
  "numerology",
  "vastu",
] as const;

export const consultationTypes = ["online", "bengaluru-offline"] as const;

export class CreateConsultationRequestDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name!: string;

  @Matches(/^\+?[0-9]{10,15}$/)
  whatsapp!: string;

  @IsEmail()
  @MaxLength(200)
  email!: string;

  @IsIn(consultationInterests)
  interest!: (typeof consultationInterests)[number];

  @IsIn(consultationTypes)
  consultationType!: (typeof consultationTypes)[number];

  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  preferredDate!: string;

  @Matches(/^\d{2}:\d{2}$/)
  preferredTime!: string;

  @IsString()
  @MinLength(10)
  @MaxLength(4000)
  message!: string;
}
