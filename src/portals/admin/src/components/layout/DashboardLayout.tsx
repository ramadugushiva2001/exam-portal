
import React from 'react';
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from './Sidebar';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center border-b bg-card px-4">
            <SidebarTrigger className="mr-4" />
            <div className="flex-1 flex items-center gap-2">
              <img src="/lovable-uploads/da808e19-6e31-4967-adad-68fd5a40fa86.png" alt="PlantechX Logo" className="w-8 h-8" />
              <h2 className="text-lg font-semibold">Master admin</h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-sm text-muted-foreground">
                Welcome, Master
              </div>
            </div>
          </header>
          <main className="flex-1 p-6 overflow-auto">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};
