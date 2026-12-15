import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ _id: false })
export class UserProfile {
  @Prop({ required: true, trim: true })
  displayName: string;

  @Prop({ trim: true, default: '' })
  bio: string;

  @Prop({ trim: true, default: '' })
  avatarUrl: string;
}

const UserProfileSchema = SchemaFactory.createForClass(UserProfile);

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ type: UserProfileSchema, required: true })
  profile: UserProfile;

  @Prop({ type: [String], default: [] })
  skills: string[];
}

export const UserSchema = SchemaFactory.createForClass(User);
