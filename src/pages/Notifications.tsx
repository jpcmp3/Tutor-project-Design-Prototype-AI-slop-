import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { notifications as initialNotifs, Notification } from "@/lib/mock-data";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Bell, Calendar, CreditCard, XCircle, AlertCircle, CheckCheck, Plus, Trash2, Send } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";

const iconMap = { booking: Calendar, payment: CreditCard, cancellation: XCircle, reminder: AlertCircle, system: Bell };

const Notifications = () => {
  const [notifs, setNotifs] = useState<Notification[]>(initialNotifs);
  const { isTeacher } = useAuth();
  const { toast } = useToast();
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newMessage, setNewMessage] = useState("");
  const [sendEmail, setSendEmail] = useState(true);
  const [sendPush, setSendPush] = useState(true);

  const markAllRead = () => setNotifs(notifs.map((n) => ({ ...n, read: true })));
  const unreadCount = notifs.filter((n) => !n.read).length;

  const handleCreate = () => {
    if (!newTitle || !newMessage) return;
    const methods = [sendEmail && "email", sendPush && "push"].filter(Boolean).join(" & ");
    const newNotif: Notification = {
      id: `n${Date.now()}`,
      title: newTitle,
      message: newMessage,
      type: "system",
      read: true,
      createdAt: new Date().toISOString(),
    };
    setNotifs([newNotif, ...notifs]);
    toast({
      title: "Notification sent!",
      description: `Sent to all students via ${methods}.`,
    });
    setNewTitle("");
    setNewMessage("");
    setCreateOpen(false);
  };

  const handleDelete = (id: string) => {
    setNotifs(notifs.filter((n) => n.id !== id));
    toast({
      title: "Notification deleted",
      description: "Push notification has been recalled. Email notifications cannot be unsent.",
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-heading">Notifications</h1>
            <p className="text-muted-foreground">{unreadCount} unread</p>
          </div>
          <div className="flex items-center gap-2">
            {isTeacher && (
              <Button onClick={() => setCreateOpen(true)}>
                <Plus className="h-4 w-4 mr-2" />Create New
              </Button>
            )}
            {unreadCount > 0 && (
              <Button variant="outline" onClick={markAllRead}><CheckCheck className="h-4 w-4 mr-2" />Mark all read</Button>
            )}
          </div>
        </div>
        <div className="space-y-3">
          {notifs.map((n) => {
            const Icon = iconMap[n.type];
            return (
              <Card key={n.id} className={n.read ? "opacity-60" : ""}>
                <CardContent className="flex items-start gap-4 p-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{n.title}</p>
                      {!n.read && <Badge className="text-[10px] px-1.5 py-0">New</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{new Date(n.createdAt).toLocaleDateString()}</p>
                  </div>
                  {isTeacher && (
                    <Button variant="ghost" size="icon" className="shrink-0 text-destructive hover:text-destructive" onClick={() => handleDelete(n.id)} title="Delete notification">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Create Notification Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">Create Notification</DialogTitle>
            <DialogDescription>Send a notification to all students</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="Notification title..." />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea value={newMessage} onChange={(e) => setNewMessage(e.target.value)} placeholder="Write your message to students..." rows={4} />
            </div>
            <div className="space-y-3">
              <p className="text-sm font-medium">Delivery Method</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Email</p>
                  <p className="text-xs text-muted-foreground">Send via email to all students</p>
                </div>
                <Switch checked={sendEmail} onCheckedChange={setSendEmail} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm">Push Notification</p>
                  <p className="text-xs text-muted-foreground">Send as a push notification</p>
                </div>
                <Switch checked={sendPush} onCheckedChange={setSendPush} />
              </div>
            </div>
            <Button onClick={handleCreate} className="w-full" disabled={!newTitle || !newMessage || (!sendEmail && !sendPush)}>
              <Send className="h-4 w-4 mr-2" />Send Notification
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default Notifications;
