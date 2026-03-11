import { useState, useRef } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { classes as initialClasses, students, subjects, timeSlots, ClassSession } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Plus, X, Paperclip, FileText, Users } from "lucide-react";
import { StudentPopover } from "@/components/StudentPopover";
import { useToast } from "@/hooks/use-toast";

interface ClassFile {
  name: string;
  size: string;
  classId: string;
}

const ManageClasses = () => {
  const [classList, setClassList] = useState<ClassSession[]>(initialClasses);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ studentId: "", subject: "", date: "", time: "", duration: "60", price: "45", notes: "", isGroup: false, groupSize: "3" });
  const [classFiles, setClassFiles] = useState<ClassFile[]>([
    { name: "Integration_Practice.pdf", size: "2.1 MB", classId: "c4" },
    { name: "Newton_Laws_Summary.docx", size: "540 KB", classId: "c5" },
  ]);
  const [attachOpen, setAttachOpen] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleCreate = () => {
    const student = students.find((s) => s.id === form.studentId);
    if (!student || !form.subject || !form.date || !form.time) return;
    const newClass: ClassSession = {
      id: `c${Date.now()}`,
      studentId: form.studentId,
      studentName: form.isGroup ? `${student.name} +${Number(form.groupSize) - 1} others` : student.name,
      subject: form.subject,
      date: form.date,
      time: form.time,
      duration: Number(form.duration),
      status: "upcoming",
      price: Number(form.price),
      notes: form.notes || undefined,
    };
    setClassList([newClass, ...classList]);
    setForm({ studentId: "", subject: "", date: "", time: "", duration: "60", price: "45", notes: "", isGroup: false, groupSize: "3" });
    setOpen(false);
    toast({ title: form.isGroup ? "Group class created" : "Class created", description: `${newClass.subject} with ${newClass.studentName}` });
  };

  const handleCancel = (id: string) => {
    setClassList(classList.map((c) => (c.id === id ? { ...c, status: "cancelled" as const } : c)));
    toast({ title: "Class cancelled" });
  };

  const handleFileAttach = (classId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    setClassFiles([...classFiles, { name: file.name, size: `${sizeMB} MB`, classId }]);
    toast({ title: "File attached", description: `${file.name} added to the lesson materials.` });
    e.target.value = "";
    setAttachOpen(null);
  };

  const upcoming = classList.filter((c) => c.status === "upcoming");
  const past = classList.filter((c) => c.status !== "upcoming");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h1 className="text-3xl font-heading">Manage Classes</h1>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-2" />New Class</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle className="font-heading">Create a Class</DialogTitle></DialogHeader>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Group class</span>
                  </div>
                  <Switch checked={form.isGroup} onCheckedChange={(v) => setForm({ ...form, isGroup: v })} />
                </div>
                {form.isGroup && (
                  <div className="space-y-2">
                    <Label>Group size</Label>
                    <Input type="number" min="2" max="10" value={form.groupSize} onChange={(e) => setForm({ ...form, groupSize: e.target.value })} />
                  </div>
                )}
                <div className="space-y-2">
                  <Label>{form.isGroup ? "Primary Student" : "Student"}</Label>
                  <Select value={form.studentId} onValueChange={(v) => setForm({ ...form, studentId: v })}>
                    <SelectTrigger><SelectValue placeholder="Select student" /></SelectTrigger>
                    <SelectContent>{students.map((s) => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Select value={form.subject} onValueChange={(v) => setForm({ ...form, subject: v })}>
                    <SelectTrigger><SelectValue placeholder="Select subject" /></SelectTrigger>
                    <SelectContent>{subjects.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Date</Label><Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} /></div>
                  <div className="space-y-2">
                    <Label>Time</Label>
                    <Select value={form.time} onValueChange={(v) => setForm({ ...form, time: v })}>
                      <SelectTrigger><SelectValue placeholder="Time" /></SelectTrigger>
                      <SelectContent>{timeSlots.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Duration (min)</Label><Input type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} /></div>
                  <div className="space-y-2"><Label>Price ($)</Label><Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></div>
                </div>
                <div className="space-y-2"><Label>Notes</Label><Textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Optional notes..." /></div>
                <Button onClick={handleCreate} className="w-full">Create Class</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <input type="file" ref={fileInputRef} className="hidden" onChange={(e) => attachOpen && handleFileAttach(attachOpen, e)} accept=".pdf,.docx,.doc,.txt,.jpg,.jpeg,.png,.pptx,.xlsx" />

        <Card>
          <CardHeader><CardTitle className="font-heading">Upcoming</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {upcoming.length === 0 ? <p className="text-sm text-muted-foreground">No upcoming classes.</p> : upcoming.map((c) => {
              const files = classFiles.filter((f) => f.classId === c.id);
              return (
                <div key={c.id} className="p-3 rounded-lg bg-muted/50 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">
                        {c.subject} — <StudentPopover studentName={c.studentName} studentId={c.studentId} />
                        {c.studentName.includes("+") && <Badge variant="outline" className="ml-2 text-xs"><Users className="h-3 w-3 mr-1" />Group</Badge>}
                      </p>
                      <p className="text-sm text-muted-foreground">{c.date} at {c.time} · {c.duration}min · ${c.price}</p>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => { setAttachOpen(c.id); fileInputRef.current?.click(); }}>
                        <Paperclip className="h-4 w-4 mr-1" />Attach
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleCancel(c.id)}>
                        <X className="h-4 w-4 mr-1" />Cancel
                      </Button>
                    </div>
                  </div>
                  {files.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {files.map((f, i) => (
                        <Badge key={i} variant="outline" className="text-xs gap-1">
                          <FileText className="h-3 w-3" />{f.name} ({f.size})
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="font-heading">Past &amp; Cancelled</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {past.map((c) => {
              const files = classFiles.filter((f) => f.classId === c.id);
              return (
                <div key={c.id} className="p-3 rounded-lg bg-muted/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{c.subject} — <StudentPopover studentName={c.studentName} studentId={c.studentId} /></p>
                      <p className="text-sm text-muted-foreground">{c.date} at {c.time}</p>
                    </div>
                    <Badge variant={c.status === "completed" ? "secondary" : "destructive"}>{c.status}</Badge>
                  </div>
                  {files.length > 0 && (
                    <div className="flex gap-2 flex-wrap">
                      {files.map((f, i) => (
                        <Badge key={i} variant="outline" className="text-xs gap-1">
                          <FileText className="h-3 w-3" />{f.name} ({f.size})
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default ManageClasses;
