'use client';

import Script from 'next/script';

export default function Page() {
  return (
    <main className="h-screen w-screen bg-black">
      <Script
        src="/embed-popup.js"
        data-lk-sandbox-id="localhost:3000"
        strategy="afterInteractive"
      />
    </main>
  );
}
