// DatingApp/components/layout/MainLayout.tsx
import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { AppBar } from './AppBar';
import { Footer } from './Footer';
import { Sidebar } from './Sidebar';

interface MainLayoutProps {
  children: React.ReactNode;
  title?: string;
  showFooter?: boolean;
  headerRight?: React.ReactNode;
}

export function MainLayout({
  children,
  title,
  showFooter = true,
  headerRight,
}: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openSidebar  = useCallback(() => setSidebarOpen(true),  []);
  const closeSidebar = useCallback(() => setSidebarOpen(false), []);

  return (
    <View className="flex-1">
      <AppBar
        title={title}
        onMenuPress={openSidebar}
        rightAction={headerRight}
      />

      <View className="flex-1">
        {children}
      </View>

      {showFooter && <Footer />}

      {/* Sidebar rendered on top of everything */}
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
    </View>
  );
}