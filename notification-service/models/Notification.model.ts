// notification-service/models/Notification.model.ts
import { prop, getModelForClass, modelOptions, Ref } from '@typegoose/typegoose';
import { Types } from 'mongoose';
import { User } from '../../user-service/models/User.model'; // adjust path

export enum NotificationType {
  INFO = 'info',
  SUCCESS = 'success',
  WARNING = 'warning',
  DREAM_REMINDER = 'dream_reminder',
  PATTERN_DETECTED = 'pattern_detected',
  NEW_INTERPRETATION = 'new_interpretation',
}

export enum DeliveryChannel {
  IN_APP = 'in_app',
  EMAIL = 'email',
  PUSH = 'push',
  SMS = 'sms',
}

@modelOptions({ schemaOptions: { timestamps: true } })
export class Notification {
  @prop({ ref: () => User, required: true })
  user!: Ref<User>;

  @prop({ required: true })
  title!: string;

  @prop({ required: true })
  message!: string;

  @prop({ enum: NotificationType, default: NotificationType.INFO })
  type!: NotificationType;

  @prop({ type: () => [DeliveryChannel], default: [DeliveryChannel.IN_APP] })
  channels!: DeliveryChannel[];

  @prop({ default: false })
  read!: boolean;

  @prop()
  readAt?: Date;

  @prop()
  data?: Record<string, any>; // e.g., { dreamId: "...", symbol: "water" }

  @prop()
  actionUrl?: string; // deep link: /dreams/abc123

  @prop({ default: Date.now() + 7 * 24 * 60 * 60 * 1000 }) // expires in 7 days
  expiresAt!: Date;
}

export const NotificationModel = getModelForClass(Notification);