'use server';

import { authClient } from '@/lib/auth-client';

export const handleSignIn = async () => {
  await authClient.signIn.social({
    provider: 'google',
    callbackURL: '/',
  });
};
