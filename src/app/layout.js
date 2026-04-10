'use client';

import { Inter } from 'next/font/google';
import '@/app/globals.css';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>LENS - Neural Neon Noir Productivity</title>
        <meta
          name="description"
          content="Neural Neon Noir - Premium Productivity System for Software Engineers"
        />
      </head>
      <body className={inter.className} style={{ background: '#050505' }}>
        {children}
      </body>
    </html>
  );
}
