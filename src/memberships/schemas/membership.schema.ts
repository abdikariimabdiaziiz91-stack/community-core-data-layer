import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type MembershipDocument = HydratedDocument<Membership>;

export type MembershipRole = 'admin' | 'member';

@Schema({ timestamps: true })
export class Membership {
  @Prop({ type: Types.ObjectId, ref: 'Community', required: true })
  communityId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;

  @Prop({ type: String, enum: ['admin', 'member'], default: 'member', required: true })
  role: MembershipRole;
}

export const MembershipSchema = SchemaFactory.createForClass(Membership);

// Compound unique index: one membership per user per community
MembershipSchema.index({ communityId: 1, userId: 1 }, { unique: true });
