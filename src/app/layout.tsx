import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: "Notoloop | Empowering Students - Bangladesh's Academic Marketplace",
  description:
    'Find your people. Find your resources. Buy and sell notes, exam guides, past papers, and study smarter with NotoAITutor.',
  icons: {
    icon: '/notoloop-icon.png',
    shortcut: '/notoloop-icon.png',
    apple: '/notoloop-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col font-sans bg-[#F8FAFC] text-slate-900 selection:bg-[#84CC16] selection:text-white"
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var badAttrs = ['cz-shortcut-listen', 'data-new-gr-c-s-check-loaded', 'data-gr-ext-installed'];
                function clean() {
                  if (document.body) {
                    badAttrs.forEach(function(a) {
                      if (document.body.hasAttribute(a)) {
                        document.body.removeAttribute(a);
                      }
                    });
                  }
                }
                clean();
                if (typeof MutationObserver !== 'undefined' && document.body) {
                  var obs = new MutationObserver(function() { clean(); });
                  obs.observe(document.body, { attributes: true, attributeFilter: badAttrs });
                }
              })();
            `,
          }}
        />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
