import { IsArray, IsEnum, IsISO8601, IsJSON, IsNotEmpty, IsOptional, IsString, IsUrl, Matches, Min, MinLength, Validate, ValidateNested } from "class-validator";
import { postStatus } from "../enums/postStatus.enum";
import { PostType } from "../enums/postType.enum";
import { CreatePostMetaOptionsDto } from "./create-post-meta-options.dto";
import { Type } from "class-transformer";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";


export class CreatePostDto {
  @ApiProperty({
    example: 'My First Post',
    description: 'The title of the post',
  })
  @IsString()
  @MinLength(4)
  @IsNotEmpty()
  title: string;
   
  @ApiProperty({
    enum:PostType,
    description: "Possible values: 'post', 'page', 'story', 'series'"
  })  
  @IsEnum(PostType)
  @IsNotEmpty()
  postType: PostType | undefined   ;
   
  @ApiProperty({
   description: "For Example - 'my-url'",
   example: 'my-first-post',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug must be URL friendly (lowercase letters, numbers, and hyphens only)',
  })
  slug: string;
  
  @ApiProperty({
    enum: postStatus,
    description: "Possible Values 'draft', ,'published', 'review','scheduled'",
  })
  @IsEnum(postStatus)
  @IsNotEmpty()
  status: postStatus | undefined;
 
  @ApiPropertyOptional({
    example: 'This is the content of my first post.',
    description: 'The content of the post',
  })
  @IsString()
  @IsOptional()
  content?: string;
  
  @ApiPropertyOptional({

    description: 'Serialize your JSON  object else a validtion error will be thrown. ',
    example:'\r\n    \"@context\": \"https:\/\/schema.org\",\r\n    \"@type\": \"Person\"\r\n ',
  })
  @IsOptional()
  @IsJSON()
  schema?:string;

  @ApiPropertyOptional({
    example:'https://example.com/images/featured-image.jpg',
    description: 'The URL of the featured image for the post',
  })
  @IsOptional()
  @IsUrl()
  featuredImageUrl?: string;
  
  @ApiPropertyOptional({
    example: new Date(),
    description: 'The date the post was published',
  })  
  @IsISO8601()
  @IsOptional()
  publishedOn?: Date;
   
  @ApiPropertyOptional({
    example: ['tag1', 'tag2'],
    description: 'The tags associated with the post',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @MinLength(3, { each: true })
  tags?: string[];


  @ApiPropertyOptional({
    description: 'The meta options for the post',
    type:'array',
    items:{
      type:'object',
      properties:{
        key:{type:'string', example:'metaKey'},
        value:{type:'string', example:'metaValue'},
      }
    },
    required: false,
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreatePostMetaOptionsDto)
  metaOptions?: CreatePostMetaOptionsDto[];
  
}