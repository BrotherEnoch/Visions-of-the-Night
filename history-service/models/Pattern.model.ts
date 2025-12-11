// history-service/models/Pattern.model.ts
import { prop, getModelForClass, modelOptions, Ref } from '@typegoose/typegoose';
import { User } from '../../user-service/models/User.model';

@modelOptions({ schemaOptions: { timestamps: true } })
export class RecurringPattern {
  @prop({ required: true })
  symbol!: string;

  @prop({ required: true })
  frequency!: number;

  @prop({ type: () => [Date], default: [] })
  occurrences!: Date[];

  @prop()
  firstSeen?: Date;

  @prop()
  lastSeen?: Date;

  @prop({ enum: ['increasing', 'stable', 'decreasing'], default: 'stable' })
  trend!: string;
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class Pattern {
  @prop({ ref: () => User, required: true })
  user!: Ref<User>;

  @prop({ type: () => [RecurringPattern], default: [] })
  symbols!: Types.Array<RecurringPattern>;

  @prop({ type: () => [String], default: [] })
  recurringEmotions!: Types.Array<string>;

  @prop({ type: () => [String], default: [] })
  recurringThemes!: Types.Array<string>;

  @prop()
  analyzedAt?: Date;
}

export const PatternModel = getModelForClass(Pattern);