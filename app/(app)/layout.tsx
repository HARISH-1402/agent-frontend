import { RootLayout } from '@/components/root-layout';

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function Layout({ children }: RootLayoutProps) {
  return (
    <RootLayout className="bg-black text-white">
      <main className="min-h-screen">{children}</main>
    </RootLayout>
  );
}
