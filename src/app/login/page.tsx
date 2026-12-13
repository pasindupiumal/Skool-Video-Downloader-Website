import React, { Suspense } from 'react';
import LoginClient from "./login-client";

export const metadata = {
  title: 'Login | Video Saver for Skool',
  description: 'Log in to manage your Video Saver for Skool license and downloads.',
  alternates: { canonical: '/login' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/login.css" />
      <Suspense fallback={null}>
        <LoginClient />
      </Suspense>
    </>
  );
}

