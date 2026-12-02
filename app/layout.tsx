import './globals.css';
import type { ReactNode } from 'react';
export const metadata = { title: '360 Toolkit', description: 'A modern Xbox 360 library and setup companion' };
export default function RootLayout({children}:{children:ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
