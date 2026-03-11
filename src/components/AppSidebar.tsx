import {
  BookOpen,
  LayoutDashboard,
  Calendar,
  History,
  Users,
  Bell,
  Settings,
  Video,
  LogOut,
  CreditCard,
  Plus,
  Gift,
  Clock,
  MessageSquare,
  Ticket,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";

import { LiveClock } from "@/components/LiveClock";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const teacherNav = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Manage Classes", url: "/classes", icon: Calendar },
  { title: "Class History", url: "/history", icon: History },
  { title: "Students", url: "/students", icon: Users },
  { title: "Video Room", url: "/video", icon: Video },
  { title: "Availability", url: "/availability", icon: Clock },
  { title: "Balance Log", url: "/balance-log", icon: Ticket },
  { title: "Payments", url: "/payments", icon: CreditCard },
  { title: "Notifications", url: "/notifications", icon: Bell },
];

const studentNav = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Book a Class", url: "/book", icon: Plus, highlight: true },
  { title: "My Classes", url: "/history", icon: History },
  { title: "Video Room", url: "/video", icon: Video },
  { title: "Payments", url: "/payments", icon: CreditCard },
  { title: "Notifications", url: "/notifications", icon: Bell },
  { title: "Contact the Teacher", url: "/contact", icon: MessageSquare },
  { title: "Invite a Friend", url: "/invite", icon: Gift },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { user, logout, isTeacher } = useAuth();
  const location = useLocation();
  const items = isTeacher ? teacherNav : studentNav;

  return (
    <Sidebar collapsible="icon">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="px-3 pt-2 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-sidebar-primary" />
              {!collapsed && (
                <span className="font-heading text-base font-bold">
                  TutorHub
                </span>
              )}
            </div>
          </SidebarGroupLabel>
          <Separator className="mb-3" />
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      end={item.url === "/dashboard"}
                      className={`hover:bg-sidebar-accent/50 ${"highlight" in item && item.highlight ? "text-sidebar-primary font-medium" : ""}`}
                      activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-3 space-y-1">
        {!collapsed && user && (
          <div className="text-xs text-sidebar-foreground/60 mb-1 truncate">
            {user.name}
          </div>
        )}
        {!collapsed && (
          <div className="mb-1">
            <LiveClock />
          </div>
        )}
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <NavLink
                to="/settings"
                className="hover:bg-sidebar-accent/50"
                activeClassName="bg-sidebar-accent text-sidebar-primary font-medium"
              >
                <Settings className="mr-2 h-4 w-4" />
                {!collapsed && <span>Settings</span>}
              </NavLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <button
                onClick={logout}
                className="flex items-center w-full text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                {!collapsed && <span>Log out</span>}
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
