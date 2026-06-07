'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import WebHeader from '@/components/header';
import WebFooter from '@/components/footer';
import { AppProvider, useAppContext } from '@/context/AppContext';

const PageLoader = dynamic(() => import('@/components/loader'), { ssr: false });

// 👇 Separate wrapper that consumes context
function InnerWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { mainPageData, loading } = useAppContext();

  const showHeaderFooterRoutes = ['/about-us', '/contact-us', '/solutions'];
  const showHeaderFooter = showHeaderFooterRoutes.includes(pathname);

  if (loading || !mainPageData) {
    return <PageLoader />;
  }

  return (
    <>
      {showHeaderFooter && <WebHeader />}
      <main>{children}</main>
      {showHeaderFooter && <WebFooter />}
    </>
  );
}

export default function ClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    return () => setIsMounted(false);
  }, []);

  if (!isMounted) {
    return <PageLoader />;
  }

  return (
    <AppProvider>
      <InnerWrapper>{children}</InnerWrapper>
    </AppProvider>
  );
}
