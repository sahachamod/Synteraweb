import CodeBlock from "@/components/docs/CodeBlock";

export default function ValidationPage() {
  return (
    <div>
      <h1 className="text-3xl font-extrabold text-navy tracking-tight mb-3">Validation</h1>
      <p className="text-lg text-gray-500 leading-relaxed mb-8">
        Automatic request validation using decorators and validation pipes.
      </p>
      <CodeBlock code="$ npm install class-validator class-transformer" />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Enable Global Validation</h2>
      <CodeBlock
        code={`import { ValidationPipe } from '@syntera/common';

const app = await SynteraFactory.create(AppModule);
app.useGlobalPipes(new ValidationPipe({
  whitelist: true,          // Strip non-decorated properties
  forbidNonWhitelisted: true, // Throw if extra properties
  transform: true,          // Auto-transform payloads to DTO instances
}));`}
        filename="main.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">DTO Decorators</h2>
      <CodeBlock
        code={`import {
  IsString, IsEmail, IsInt, IsOptional, IsEnum,
  MinLength, MaxLength, Min, Max,
  IsArray, ArrayMinSize, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUserDto {
  @IsString()
  @MinLength(2)
  @MaxLength(50)
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8)
  password: string;

  @IsEnum(UserRole)
  role: UserRole;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(120)
  age?: number;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => AddressDto)
  addresses: AddressDto[];
}`}
        filename="create-user.dto.ts"
        lang="typescript"
      />

      <h2 className="text-xl font-bold text-navy mt-10 mb-4">Error Response</h2>
      <CodeBlock
        code={`// Invalid request automatically returns:
{
  "statusCode": 400,
  "message": [
    "name must be longer than or equal to 2 characters",
    "email must be an email",
    "password must be longer than or equal to 8 characters"
  ],
  "error": "Bad Request"
}`}
        lang="json"
      />
    </div>
  );
}
