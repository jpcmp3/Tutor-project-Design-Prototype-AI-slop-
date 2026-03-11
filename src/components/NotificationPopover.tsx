import { useState } from "react";
import { Bell, Calendar, CreditCard, XCircle, AlertCircle, Settings } from "lucide-react";
import { notifications as initialNotifs } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Link } from "react-router-dom";

const iconMap = { booking: Calendar, payment: CreditCard, cancellation: XCircle, reminder: AlertCircle, system: Bell };

export function NotificationPopover() {
  const [notifs, setNotifs] = useState(initialNotifs);
  const unreadCount = notifs.filter((n) => !n.read).length;

  const markAllRead = () => setNotifs(notifs.map((n) => ({ ...n, read: true })));

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-destructive text-destructive-foreground text-[10px] flex items-center justify-center font-bold">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="end">
        <div className="flex items-center justify-between p-3 border-b">
          <p className="font-heading text-sm font-semibold">Notifications</p>
          {unreadCount > 0 && (
            <Button variant="ghost" size="sm" className="text-xs h-7" onClick={markAllRead}>
              Mark all read
            </Button>
          )}
        </div>
        <div className="max-h-72 overflow-y-auto divide-y">
          {notifs.slice(0, 5).map((n) => {
            const Icon = iconMap[n.type];
            return (
              <div key={n.id} className={`flex items-start gap-3 p-3 ${!n.read ? "bg-primary/5" : ""}`}>
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{n.title}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{n.message}</p>
                </div>
                {!n.read && <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />}
              </div>
            );
          })}
        </div>
        <div className="p-2 border-t flex items-center gap-1">
          <Button variant="ghost" size="sm" className="flex-1 text-xs" asChild>
            <Link to="/notifications">View all notifications</Link>
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" asChild title="Notification settings">
            <Link to="/settings?tab=notifications">
              <Settings className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
