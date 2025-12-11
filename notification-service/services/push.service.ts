// notification-service/services/push.service.ts
import webpush from 'web-push';
import { Notification } from '../models/Notification.model';
import { PushSubscriptionModel } from '../../user-service/models/PushSubscription.model'; // assume exists

webpush.setVapidDetails(
  'mailto:support@visionsofthenight.app',
  process.env.VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
);

export const sendPush = async (userId: string, notification: Notification) => {
  const subscriptions = await PushSubscriptionModel.find({ user: userId });

  const payload = JSON.stringify({
    title: notification.title,
    body: notification.message,
    icon: '/icon-192.png',
    badge: '/badge-72.png',
    data: { url: notification.actionUrl || '/notifications' },
  });

  const promises = subscriptions.map(sub =>
    webpush.sendNotification(sub, payload).catch(async err => {
      if (err.statusCode === 410) {
        // Subscription expired
        await PushSubscriptionModel.deleteOne({ _id: sub._id });
      }
    })
  );

  await Promise.allSettled(promises);
};