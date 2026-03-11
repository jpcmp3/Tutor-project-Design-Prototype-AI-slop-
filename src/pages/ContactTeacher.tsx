import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { teacher } from "@/lib/mock-data";
import { Send, MessageSquare } from "lucide-react";

const mockMessages = [
  { id: "m1", from: "student", subject: "Question about homework", message: "Hi, I had a question about the integration exercises from last class. Could you clarify problem #3?", date: "2026-03-10T14:00:00" },
  { id: "m2", from: "teacher", subject: "Re: Question about homework", message: "Of course! For problem #3, remember to use integration by parts. I'll go over it in detail in our next session.", date: "2026-03-10T15:30:00" },
  { id: "m3", from: "student", subject: "Schedule change request", message: "Would it be possible to move our Thursday session to Friday this week?", date: "2026-03-08T10:00:00" },
];

const ContactTeacher = () => {
  const { toast } = useToast();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [category, setCategory] = useState("general");

  const handleSend = () => {
    if (!subject || !message) return;
    toast({ title: "Message sent!", description: `Your message has been sent to ${teacher.name}.` });
    setSubject("");
    setMessage("");
    setCategory("general");
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-heading">Contact Teacher</h1>
          <p className="text-muted-foreground">Send a message to {teacher.name}</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <Send className="h-5 w-5 text-primary" /> New Message
            </CardTitle>
            <CardDescription>Your teacher will be notified via email</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="general">General</SelectItem>
                  <SelectItem value="homework">Homework Help</SelectItem>
                  <SelectItem value="schedule">Schedule Change</SelectItem>
                  <SelectItem value="billing">Billing Question</SelectItem>
                  <SelectItem value="feedback">Feedback</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Subject</Label>
              <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Brief subject line..." />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Write your message..." rows={5} />
            </div>
            <Button onClick={handleSend} disabled={!subject || !message} className="w-full">
              <Send className="h-4 w-4 mr-2" /> Send Message
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" /> Message History
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockMessages.map((m) => (
              <div key={m.id} className={`p-3 rounded-lg ${m.from === "student" ? "bg-primary/5 ml-4" : "bg-muted/50 mr-4"}`}>
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-medium">{m.subject}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(m.date).toLocaleDateString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">{m.message}</p>
                <p className="text-xs text-muted-foreground mt-1 font-medium">
                  {m.from === "student" ? "You" : teacher.name}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ContactTeacher;
