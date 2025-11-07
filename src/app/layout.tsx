// src/app/layout.tsx
import './globals.css';

export const metadata = {
  title: 'Phishing Detection System',
  description: 'AI-powered email phishing detection with Nigerian context analysis',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <h1 className="text-2xl font-bold text-blue-800">
              🛡️ Nigerian Phishing Detector
            </h1>
            <p className="text-gray-600">AI-powered email security with cultural context</p>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}