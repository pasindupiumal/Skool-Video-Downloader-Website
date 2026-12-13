import React, { Suspense } from 'react';
import RegisterClient from "./register-client";

export const metadata = {
  title: 'Sign Up | Video Saver for Skool',
  description: 'Create an account to get your 5 free Skool video downloads.',
  alternates: { canonical: '/register' },
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/assets/css/login.css" />
      <Suspense fallback={null}>
        <RegisterClient />
      </Suspense>
    </>
  );
}
