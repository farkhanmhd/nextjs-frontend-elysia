'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { authClient } from '@/lib/auth-client';

const HomePage = () => {
  const { data: session } = authClient.useSession();
  const { push } = useRouter();
  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          push('/login');
        },
      },
    });
  };

  return (
    <div>
      <h1>Home Page</h1>
      <Link href="/profile">Go to Profile Page</Link>
      <br />
      {session?.user ? (
        <Button
          className="p-0 text-white"
          onClick={handleSignOut}
          variant="link"
        >
          Logout
        </Button>
      ) : (
        <Link href="/login">Login</Link>
      )}
    </div>
  );
};

export default HomePage;
