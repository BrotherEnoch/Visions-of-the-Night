// src/services/email.service.ts
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendVerificationEmail = async (to: string, token: string) => {
  const link = `${process.env.APP_URL}/verify-email?token=${token}`;
  await transporter.sendMail({
    from: '"Visions of the Night" <no-reply@visionsofthenight.com>',
    to,
    subject: "Verify Your Email",
    html: `<p>Click <a href="${link}">here</a> to verify your email.</p>`,
  });
};