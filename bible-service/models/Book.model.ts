// bible-service/models/Book.model.ts
import { prop, getModelForClass, modelOptions } from '@typegoose/typegoose';

@modelOptions({ schemaOptions: { timestamps: false } })
export class Book {
  @prop({ required: true, unique: true })
  name!: string;

  @prop({ required: true, unique: true })
  abbreviation!: string;

  @prop({ required: true })
  testament!: 'Old' | 'New';

  @prop({ required: true })
  chapters!: number;

  @prop({ default: 0 })
  order!: number; // canonical order
}

export const BookModel = getModelForClass(Book);