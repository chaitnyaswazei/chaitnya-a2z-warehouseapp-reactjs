/**
 * DefaultLayout — Sidebar + TopNavBar shell for container-driven pages.
 *
 * Future feature containers (Dashboard, Inventory, etc.) wrap themselves in
 * `DefaultLayout` when they are mounted directly through the route registry.
 * During the migration `App.tsx` still owns the layout for pages that have
 * not yet moved to containers, so this component is opt-in.
 */

import { ReactNode, useState } from "react";

import { Sidebar } from "src/components/Sidebar";
import { TopNavBar } from "src/components/TopNavBar";
import type { PageType, UserRole } from "src/routes/constants";

interface DefaultLayoutProps {
  currentPage: PageType;
  currentRole: UserRole;
  onNavigate: (page: PageType) => void;
  onLogout: () => void;
  children: ReactNode;
}

export const DefaultLayout = ({
  currentPage,
  currentRole,
  onNavigate,
  onLogout,
  children,
}: DefaultLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <Sidebar
        currentPage={currentPage}
        currentRole={currentRole}
        onClose={() => setSidebarOpen(false)}
        onPageChange={(page: string) => {
          onNavigate(page as PageType);
          setSidebarOpen(false);
        }}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <TopNavBar
          currentRole={currentRole}
          onRoleChange={() => {}}
          onSidebarToggle={() => setSidebarOpen((v) => !v)}
          sidebarOpen={sidebarOpen}
          onLogout={onLogout}
        />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
};

export default DefaultLayout;
