// history-service/models/Analytics.model.ts
import { prop, getModelForClass, modelOptions, Ref } from '@typegoose/typegoose';
import { User } from '../../user-service/models/User.model';

@modelOptions({ schemaOptions: { timestamps: true } })
export class Analytics {
  @prop({ ref: () => User, required: true })
  user!: Ref<User>;

  @prop({ default: 0 })
  totalDreams!: number;

  @prop({ default: 0 })
  lucidCount!: number;

  @prop({ default: 0 })
  nightmareCount!: number;

  @prop()
  streakDays!: number;

  @prop()
  longestStreak!: number;

  @prop({ type: () => Date })
  lastEntryDate?: Date;

  @prop({ type: () => [Number], default: [] })
  monthlyCounts!: number[]; // last 12 months
}

export const AnalyticsModel = getModelForClass(Analytics);