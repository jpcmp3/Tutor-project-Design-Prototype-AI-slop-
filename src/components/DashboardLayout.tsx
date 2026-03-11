import { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { NotificationPopover } from "@/components/NotificationPopover";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/lib/auth-context";
import { studentClassBalances } from "@/lib/mock-data";
import { Ticket } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, isTeacher } = useAuth();
  const classBalance = user ? (studentClassBalances[user.id] ?? 0) : 0;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center justify-between border-b px-4 shadow-sm">
            <SidebarTrigger />
            <div className="flex items-center gap-3">
              {!isTeacher && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/5 border border-primary/10">
                  <Ticket className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-medium text-muted-foreground">Remaining Classes:</span>
                  <span className={`text-sm font-heading ${classBalance <= 2 ? "text-destructive" : "text-foreground"}`}>{classBalance}</span>
                </div>
              )}
              <ThemeToggle />
              <NotificationPopover />
            </div>
          </header>
          <main className="flex-1 p-6 overflow-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
