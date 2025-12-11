// notification-service/services/sms.service.ts
import twilio from 'twilio';
import { Notification } from '../models/Notification.model';
import { UserModel } from '../../user-service/models/User.model';

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

export const sendSMS = async (userId: string, notification: Notification) => {
  const user = await UserModel.findById(userId).select('phone preferences');
  if (!user?.phone || !user.preferences?.smsNotifications) return;

  await client.messages.create({
    body: `${notification.title}\n${notification.message}\n\nOpen: ${process.env.APP_URL}${notification.actionUrl || ''}`,
    from: process.env.TWILIO_FROM,
    to: user.phone,
  });
};