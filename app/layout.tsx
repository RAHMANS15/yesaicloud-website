import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'YES AI Cloud | Cloud, AI & Intelligent Automation', description: 'Cloud infrastructure, Microsoft 365, enterprise AI and IT solutions from YES AI Cloud, a YES Technologies brand.', metadataBase: new URL('https://yesaicloud.com') };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) { return <html lang="en"><body>{children}</body></html>; }
