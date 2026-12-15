import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/shared/Navbar';
import CommandPalette from '@/components/shared/CommandPalette';
import Footer from '@/components/shared/Footer';
import SmoothScroll from '@/components/shared/SmoothScroll';
import { ScrollProgressBar } from '@/components/shared/MotionPrimitives';
import { ThemeProvider } from '@/components/shared/ThemeProvider';
import { Toaster } from 'sonner';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Shivshankar D. Mali — Software Engineer',
  description:
    'Portfolio of Shivshankar D. Mali, Computer Engineering student and full-stack software engineer building AI systems, Java backend services, and Next.js applications.',
  keywords: [
    'Shivshankar Mali',
    'Software Engineer',
    'Full Stack Developer',
    'AI Systems',
    'Next.js',
    'Java',
    'Portfolio',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground overflow-x-hidden">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SmoothScroll>
            <ScrollProgressBar />
            <Navbar />
            <CommandPalette />
            {children}
            <Footer />
            <Toaster
              position="bottom-right"
              toastOptions={{
                className:
                  '!bg-card !text-card-foreground !border !border-border-strong !rounded-2xl !shadow-lg',
              }}
            />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
