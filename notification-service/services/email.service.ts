// notification-service/services/email.service.ts
import nodemailer from 'nodemailer';
import { NotificationModel, Notification } from '../models/Notification.model';
import { UserModel } from '../../user-service/models/User.model';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendEmail = async (userId: string, notification: Notification) => {
  const user = await UserModel.findById(userId).select('email name preferences');
  if (!user || !user.preferences?.emailNotifications) return;

  const appUrl = process.env.APP_URL || 'https://visionsofthenight.app';

  await transporter.sendMail({
    from: `"Visions of the Night" <${process.env.SMTP_FROM}>`,
    to: user.email,
    subject: notification.title,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
        <h2 style="color: #4a0e78;">${notification.title}</h2>
        <p style="font-size: 16px; color: #333;">${notification.message}</p>
        ${notification.actionUrl
          ? `<p><a href="${appUrl}${notification.actionUrl}" style="background:#4a0e78;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;">View in App</a></p>`
          : ''
        }
        <hr>
        <small style="color:#888;">You received this because you have email notifications enabled. <a href="${appUrl}/settings">Change settings</a></small>
      </div>
    `,
  });
};