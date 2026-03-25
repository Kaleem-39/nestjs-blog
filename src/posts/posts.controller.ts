import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { PostsService } from './providers/posts.service';
import { ApiOperation, ApiProperty, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreatePostDto } from './dtos/create-post.dto';
import { PatchPostDto } from './dtos/patch-post.dto';

@Controller('posts')
@ApiTags('Posts')
export class PostsController {
  constructor(
    /*
     *  Injecting Posts Service
     */
    private readonly postsService: PostsService,
  ) {}

  /*
   * GET localhost:3000/posts/:userId
   */
  @Get('/:userId?')
  public getPosts(@Param('userId') userId: string) {
    return this.postsService.findAll(userId);
  }
@ApiOperation({
  summary:"Create a new Blog Post."
})
@ApiResponse({
  status:201,
  description:'Post Created Successfully.'
})
@Post()
public createPost(@Body() createPostDto: CreatePostDto) {


}
@ApiOperation({
  summary:"Update a  Blog Post."
})
@ApiResponse({
  status:200,
  description:'Post Updated Successfully.'
})
@Patch()
public updatePost(@Body() patchPostDto: PatchPostDto) {

}
}