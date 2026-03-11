import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { NotificationPopover } from "@/components/NotificationPopover";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useAuth } from "@/lib/auth-context";
import { studentClassBalances } from "@/lib/mock-data";
import { Ticket } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function DashboardLayout({ children }: { children: ReactNode }) {
  const { user, isTeacher } = useAuth();
  const classBalance = user ? (studentClassBalances[user.id] ?? 0) : 0;

  // mock a random countdown string for display
  const mockTime = `${Math.floor(Math.random() * 12) + 1}h ${Math.floor(Math.random() * 60)}m`;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col">
          <header className="h-14 flex items-center justify-between border-b px-4 shadow-sm relative">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              {/* time and button next to sidebar toggle - hidden on xl+ */}
              {user && (
                <div className="hidden sm:flex xl:hidden items-center gap-2">
                  <span className="text-sm text-foreground">
                    Time until next class: {mockTime}
                  </span>
                  <Button size="sm" variant="secondary" asChild>
                    <Link to="/video">Join Classroom</Link>
                  </Button>
                </div>
              )}
              {/* centered time and button on xl+ */}
              {user && (
                <div className="hidden xl:flex absolute inset-0 items-center justify-center gap-2 pointer-events-none">
                  <span className="text-sm text-foreground">
                    Time until next class: {mockTime}
                  </span>
                  <Button
                    size="sm"
                    variant="secondary"
                    asChild
                    className="pointer-events-auto"
                  >
                    <Link to="/video">Join Classroom</Link>
                  </Button>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              {!isTeacher ? (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/5 border border-primary/10">
                  <Ticket className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-medium text-muted-foreground">
                    Remaining Classes:
                  </span>
                  <span
                    className={`text-sm font-heading ${
                      classBalance <= 2 ? "text-destructive" : "text-foreground"
                    }`}
                  >
                    {classBalance}
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/5 border border-primary/10">
                  <Ticket className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-medium text-muted-foreground">
                    Classes today:
                  </span>
                  <span className="text-sm font-heading text-foreground">
                    5
                  </span>
                </div>
              )}
              <ThemeToggle />
              <NotificationPopover />
            </div>
          </header>
          <main className="flex-1 p-6 overflow-auto pb-16">{children}</main>
        </div>
      </div>
      {/* mobile bottom bar */}
      {user && (
        <div className="fixed bottom-0 w-full bg-background border-t p-2 flex items-center justify-center gap-2 sm:hidden z-50">
          <span className="text-sm text-foreground">
            Time until next class: {mockTime}
          </span>
          <Button size="sm" variant="secondary" asChild>
            <Link to="/video">Join Classroom</Link>
          </Button>
        </div>
      )}
    </SidebarProvider>
  );
}
