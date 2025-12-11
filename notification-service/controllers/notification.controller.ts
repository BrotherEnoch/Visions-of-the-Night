// notification-service/controllers/notification.controller.ts
import { Request, Response } from 'express';
import { NotificationModel } from '../models/Notification.model';
import * as notificationService from '../services/email.service';
import * as pushService from '../services/push.service';

export const getNotifications = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    const { unreadOnly = false, limit = 50 } = req.query;

    const filter: any = { user: userId };
    if (unreadOnly === 'true') filter.read = false;

    const notifications = await NotificationModel.find(filter)
      .sort({ createdAt: -1 })
      .limit(+limit);

    res.json(notifications);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = req.user!.id;

    await NotificationModel.updateOne(
      { _id: id, user: userId },
      { read: true, readAt: new Date() }
    );

    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const markAllAsRead = async (req: Request, res: Response) => {
  try {
    const userId = req.user!.id;
    await NotificationModel.updateMany(
      { user: userId, read: false },
      { read: true, readAt: new Date() }
    );
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Internal: called by other services
export const sendNotification = async (
  userId: string,
  payload: {
    title: string;
    message: string;
    type?: NotificationType;
    data?: Record<string, any>;
    actionUrl?: string;
    channels?: DeliveryChannel[];
  }
) => {
  const notification = new NotificationModel({
    user: userId,
    ...payload,
    channels: payload.channels || [DeliveryChannel.IN_APP],
  });

  await notification.save();

  // Fire-and-forget delivery
  if (notification.channels.includes(DeliveryChannel.EMAIL)) {
    notificationService.sendEmail(userId, notification).catch(console.error);
  }
  if (notification.channels.includes(DeliveryChannel.PUSH)) {
    pushService.sendPush(userId, notification).catch(console.error);
  }
  // SMS can be added later

  return notification;
};