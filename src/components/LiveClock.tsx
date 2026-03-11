import { useState, useEffect } from "react";
import { Clock } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Popover, PopoverContent, PopoverTrigger
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const dateStr = time.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
  const timeStr = time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className="flex items-center gap-1.5 text-sm text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors cursor-pointer">
          <Clock className="h-3.5 w-3.5" />
          <span className="font-mono text-xs">{dateStr} · {timeStr}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-3" align="end">
        <p className="text-sm font-medium mb-2">Your timezone</p>
        <p className="text-xs text-muted-foreground mb-3">{Intl.DateTimeFormat().resolvedOptions().timeZone}</p>
        <Button variant="outline" size="sm" className="w-full" asChild>
          <Link to="/settings">Change timezone in Settings</Link>
        </Button>
      </PopoverContent>
    </Popover>
  );
}
