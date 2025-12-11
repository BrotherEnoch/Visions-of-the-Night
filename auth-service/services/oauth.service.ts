// src/services/oauth.service.ts
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import { PrismaClient } from '@prisma/client';
import { generateAccessToken, generateRefreshToken } from './jwt.service';

const prisma = new PrismaClient();

export const setupGoogleOAuth = () => {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        callbackURL: `${process.env.APP_URL}/api/auth/google/callback`,
        scope: ['profile', 'email'],
      },
      async (accessToken, refreshToken, profile, done) => {
        let user = await prisma.user.findUnique({
          where: { email: profile.emails![0].value },
        });

        if (!user) {
          user = await prisma.user.create({
            data: {
              email: profile.emails![0].value,
              name: profile.displayName,
              avatar: profile.photos?.[0]?.value,
              isVerified: true,
            },
          });
        }

        const tokens = {
          accessToken: generateAccessToken({ id: user.id, email: user.email, role: user.role }),
          refreshToken: generateRefreshToken({ id: user.id }),
        };

        done(null, { user, tokens });
      }
    )
  );
};

// Same pattern for Facebook
export const setupFacebookOAuth = () => {
  passport.use(
    new FacebookStrategy(
      {
        clientID: process.env.FACEBOOK_APP_ID!,
        clientSecret: process.env.FACEBOOK_APP_SECRET!,
        callbackURL: `${process.env.APP_URL}/api/auth/facebook/callback`,
        profileFields: ['id', 'emails', 'name', 'picture.type(large)'],
      },
      async (accessToken, refreshToken, profile, done) => {
        // identical logic as Google
        // ...
      }
    )
  );
};