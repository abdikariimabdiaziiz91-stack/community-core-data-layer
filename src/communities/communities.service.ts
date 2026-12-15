import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Community, CommunityDocument } from './schemas/community.schema';
import { Membership, MembershipDocument } from '../memberships/schemas/membership.schema';
import { User, UserDocument } from '../users/schemas/user.schema';
import { CreateCommunityDto } from './dto/create-community.dto';
import { AddMemberDto } from '../memberships/dto/add-member.dto';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name) private readonly communityModel: Model<CommunityDocument>,
    @InjectModel(Membership.name) private readonly membershipModel: Model<MembershipDocument>,
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async create(dto: CreateCommunityDto) {
    const userExists = await this.userModel.exists({ _id: dto.userId });
    if (!userExists) {
      throw new NotFoundException(`Acting user "${dto.userId}" not found`);
    }

    const community = await this.communityModel.create({
      name: dto.name,
      description: dto.description ?? '',
      createdBy: new Types.ObjectId(dto.userId),
    });

    const membership = await this.membershipModel.create({
      communityId: community._id,
      userId: new Types.ObjectId(dto.userId),
      role: 'admin',
    });

    return { community, membership };
  }

  async addMember(communityId: string, dto: AddMemberDto) {
    const communityExists = await this.communityModel.exists({ _id: communityId });
    if (!communityExists) {
      throw new NotFoundException(`Community "${communityId}" not found`);
    }

    const userExists = await this.userModel.exists({ _id: dto.userId });
    if (!userExists) {
      throw new NotFoundException(`User "${dto.userId}" not found`);
    }

    return this.membershipModel.create({
      communityId: new Types.ObjectId(communityId),
      userId: new Types.ObjectId(dto.userId),
      role: 'member',
    });
  }
}
