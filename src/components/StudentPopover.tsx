import { students, studentClassBalances } from "@/lib/mock-data";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User as UserIcon, Ticket, Send, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

interface StudentPopoverProps {
  studentName: string;
  studentId?: string;
  children?: React.ReactNode;
}

function formatLastOnline(dateStr?: string) {
  if (!dateStr) return "Unknown";
  const d = new Date(dateStr);
  const now = new Date("2026-03-11T12:00:00");
  const diffMs = now.getTime() - d.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return "Yesterday";
  return `${diffDays}d ago`;
}

export function StudentPopover({ studentName, studentId, children }: StudentPopoverProps) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const student = studentId
    ? students.find((s) => s.id === studentId)
    : students.find((s) => s.name === studentName);

  const [notifyOpen, setNotifyOpen] = useState(false);
  const [notifyTitle, setNotifyTitle] = useState("");
  const [notifyMessage, setNotifyMessage] = useState("");
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyPush, setNotifyPush] = useState(true);

  if (!student) {
    return <>{children ?? studentName}</>;
  }

  const balance = studentClassBalances[student.id] ?? 0;

  const handleNavigateToStudent = () => {
    navigate(`/students?focus=${student.id}`);
  };

  const handleScheduleClass = () => {
    navigate(`/classes?schedule=${encodeURIComponent(student.id)}`);
    toast({ title: "Schedule a class", description: `Open Manage Classes to create a session with ${student.name}.` });
  };

  const handleSendNotification = () => {
    if (!notifyTitle || !notifyMessage) return;
    const methods = [notifyEmail && "email", notifyPush && "push"].filter(Boolean).join(" & ");
    toast({
      title: "Notification sent!",
      description: `Sent to ${student.name} via ${methods}.`,
    });
    setNotifyTitle("");
    setNotifyMessage("");
    setNotifyOpen(false);
  };

  return (
    <>
      <Popover>
        <PopoverTrigger asChild>
          <button type="button" className="text-left font-medium hover:text-primary underline-offset-2 hover:underline transition-colors cursor-pointer">
            {children ?? studentName}
          </button>
        </PopoverTrigger>
        <PopoverContent className="w-72" align="start">
          <div className="space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleNavigateToStudent}
                  className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors cursor-pointer"
                  title="View in Students page"
                >
                  <UserIcon className="h-4 w-4" />
                </button>
                <div>
                  <p className="font-medium text-sm">{student.name}</p>
                  <p className="text-xs text-muted-foreground">{student.email}</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0"
                onClick={() => setNotifyOpen(true)}
                title="Send notification"
              >
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
            {student.bio && (
              <p className="text-xs text-muted-foreground">{student.bio}</p>
            )}
            <div className="flex flex-wrap gap-1">
              {student.subjects?.map((sub) => (
                <Badge key={sub} variant="secondary" className="text-[10px]">{sub}</Badge>
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t">
              <span>Last online: {formatLastOnline(student.lastOnline)}</span>
              <div className="flex items-center gap-1">
                <Ticket className="h-3 w-3 text-primary" />
                <span className={`font-medium ${balance <= 2 ? "text-destructive" : "text-foreground"}`}>{balance} classes left</span>
              </div>
            </div>
            <Button variant="outline" size="sm" className="w-full text-xs" onClick={handleScheduleClass}>
              <Calendar className="h-3 w-3 mr-1" />Schedule Class
            </Button>
          </div>
        </PopoverContent>
      </Popover>

      {/* Send notification dialog */}
      <Dialog open={notifyOpen} onOpenChange={setNotifyOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">Notify {student.name}</DialogTitle>
            <DialogDescription>Send a notification to this student</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={notifyTitle} onChange={(e) => setNotifyTitle(e.target.value)} placeholder="Notification title..." />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea value={notifyMessage} onChange={(e) => setNotifyMessage(e.target.value)} placeholder="Your message..." rows={3} />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm">Email</p>
                <Switch checked={notifyEmail} onCheckedChange={setNotifyEmail} />
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm">Push Notification</p>
                <Switch checked={notifyPush} onCheckedChange={setNotifyPush} />
              </div>
            </div>
            <Button onClick={handleSendNotification} className="w-full" disabled={!notifyTitle || !notifyMessage || (!notifyEmail && !notifyPush)}>
              <Send className="h-4 w-4 mr-2" />Send
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
