// history-service/models/History.model.ts
import { prop, getModelForClass, modelOptions, Ref } from '@typegoose/typegoose';
import { Types } from 'mongoose';
import { User } from '../../user-service/models/User.model'; // adjust path as needed

@modelOptions({ schemaOptions: { timestamps: true } })
export class DreamEntry {
  @prop({ required: true })
  title!: string;

  @prop({ required: true, maxlength: 10000 })
  description!: string;

  @prop({ type: () => [String], default: [] })
  symbols!: Types.Array<string>;

  @prop({ type: () => [String], default: [] })
  emotions!: Types.Array<string>;

  @prop()
  dreamDate?: Date;

  @prop({ default: false })
  isLucid!: boolean;

  @prop({ default: false })
  isNightmare!: boolean;

  @prop()
  clarity?: number; // 1-10

  @prop({ type: () => [String], default: [] })
  tags!: Types.Array<string>;
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class History {
  @prop({ ref: () => User, required: true })
  user!: Ref<User>;

  @prop({ type: () => [DreamEntry], default: [] })
  entries!: Types.Array<DreamEntry>;

  @prop({ default: 0 })
  totalDreams!: number;

  @prop()
  lastDreamDate?: Date;
}

export const HistoryModel = getModelForClass(History);