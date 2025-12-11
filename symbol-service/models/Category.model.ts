// symbol-service/models/Category.model.ts
import { prop, getModelForClass, modelOptions } from '@typegoose/typegoose';

@modelOptions({ schemaOptions: { timestamps: true } })
export class Category {
  @prop({ required: true, unique: true })
  name!: string;

  @prop({ required: true, unique: true })
  slug!: string;

  @prop()
  description?: string;

  @prop({ default: 0 })
  symbolCount!: number;
}

export const CategoryModel = getModelForClass(Category);