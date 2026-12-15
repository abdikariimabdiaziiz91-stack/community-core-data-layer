import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type CommunityDocument = HydratedDocument<Community>;

export function slugifyName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

@Schema({ timestamps: true })
export class Community {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop({ trim: true, default: '' })
  description: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  createdBy: Types.ObjectId;
}

export const CommunitySchema = SchemaFactory.createForClass(Community);

// Text index for searching communities
CommunitySchema.index({ name: 'text', description: 'text' });

// Auto-generate unique-ready slug from name before validation
CommunitySchema.pre('validate', function (next) {
  if (this.isModified('name') || !this.slug) {
    this.slug = slugifyName(this.name);
  }
  next();
});
