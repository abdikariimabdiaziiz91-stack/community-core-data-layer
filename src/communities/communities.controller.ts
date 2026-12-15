import { Body, Controller, Param, Post } from '@nestjs/common';
import { CommunitiesService } from './communities.service';
import { CreateCommunityDto } from './dto/create-community.dto';
import { AddMemberDto } from '../memberships/dto/add-member.dto';
import { ParseObjectIdPipe } from '../common/pipes/parse-object-id.pipe';

@Controller('api/communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Post()
  create(@Body() dto: CreateCommunityDto) {
    return this.communitiesService.create(dto);
  }

  @Post(':id/members')
  addMember(
    @Param('id', ParseObjectIdPipe) communityId: string,
    @Body() dto: AddMemberDto,
  ) {
    return this.communitiesService.addMember(communityId, dto);
  }
}
