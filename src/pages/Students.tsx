import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import {
  students as initialStudents,
  User,
  studentClassBalances,
} from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  Pencil,
  Trash2,
  User as UserIcon,
  Globe,
  Ticket,
  Minus,
  CreditCard,
  Calendar,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const timezones = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Paris",
  "Europe/Sofia",
  "Asia/Tokyo",
  "Asia/Shanghai",
  "Australia/Sydney",
];
const currencies = ["USD", "EUR", "GBP", "JPY", "BGN"];
const languages = ["English", "日本語", "Български", "Français", "العربية"];
const countries = [
  "United States",
  "United Kingdom",
  "Japan",
  "Bulgaria",
  "France",
  "Germany",
  "Spain",
  "Italy",
  "Canada",
  "Australia",
];

interface StudentPrefs {
  timezone: string;
  currency: string;
  language: string;
  country: string;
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

const Students = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [studentList, setStudentList] = useState<User[]>(initialStudents);
  const [balances, setBalances] = useState<Record<string, number>>({
    ...studentClassBalances,
  });
  const [editStudent, setEditStudent] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [prefsStudent, setPrefsStudent] = useState<User | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    bio: "",
    subjects: "",
  });
  const [prefs, setPrefs] = useState<StudentPrefs>({
    timezone: "UTC",
    currency: "USD",
    language: "English",
    country: "United States",
  });
  const { toast } = useToast();

  // Delete confirmation
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleteStudent, setDeleteStudent] = useState<User | null>(null);
  const [deleteConfirmName, setDeleteConfirmName] = useState("");

  // Focus on specific student from URL
  const focusStudentId = searchParams.get("focus");

  useEffect(() => {
    if (focusStudentId) {
      const el = document.getElementById(`student-${focusStudentId}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("ring-2", "ring-primary");
        setTimeout(() => el.classList.remove("ring-2", "ring-primary"), 3000);
      }
    }
  }, [focusStudentId]);

  const adjustBalance = (studentId: string, delta: number) => {
    const student = studentList.find((s) => s.id === studentId);
    setBalances((prev) => {
      const current = prev[studentId] ?? 0;
      const next = Math.max(0, current + delta);
      return { ...prev, [studentId]: next };
    });
    toast({
      title: "Class balance updated",
      description: `${student?.name ?? "Student"}'s balance has been ${delta > 0 ? "increased" : "decreased"} successfully.`,
    });
  };

  const openCreate = () => {
    setEditStudent(null);
    setForm({ name: "", email: "", bio: "", subjects: "" });
    setOpen(true);
  };

  const openEdit = (s: User) => {
    setEditStudent(s);
    setForm({
      name: s.name,
      email: s.email,
      bio: s.bio || "",
      subjects: s.subjects?.join(", ") || "",
    });
    setOpen(true);
  };

  const openPrefs = (s: User) => {
    setPrefsStudent(s);
    setPrefs({
      timezone: "Asia/Tokyo",
      currency: "JPY",
      language: "English",
      country: "Japan",
    });
    setPrefsOpen(true);
  };

  const handleSave = () => {
    if (!form.name || !form.email) return;
    if (editStudent) {
      setStudentList(
        studentList.map((s) =>
          s.id === editStudent.id
            ? {
                ...s,
                name: form.name,
                email: form.email,
                bio: form.bio,
                subjects: form.subjects
                  .split(",")
                  .map((x) => x.trim())
                  .filter(Boolean),
              }
            : s,
        ),
      );
      toast({ title: "Student updated" });
    } else {
      const newStudent: User = {
        id: `s${Date.now()}`,
        name: form.name,
        email: form.email,
        role: "student",
        bio: form.bio,
        subjects: form.subjects
          .split(",")
          .map((x) => x.trim())
          .filter(Boolean),
        joinedAt: new Date().toISOString().split("T")[0],
      };
      setStudentList([...studentList, newStudent]);
      toast({ title: "Student added" });
    }
    setOpen(false);
  };

  const handleSavePrefs = () => {
    toast({
      title: "Preferences updated",
      description: `Updated settings for ${prefsStudent?.name}`,
    });
    setPrefsOpen(false);
  };

  const openDeleteConfirm = (s: User) => {
    setDeleteStudent(s);
    setDeleteConfirmName("");
    setDeleteOpen(true);
  };

  const handleDelete = () => {
    if (!deleteStudent || deleteConfirmName !== deleteStudent.name) return;
    setStudentList(studentList.filter((s) => s.id !== deleteStudent.id));
    toast({
      title: "Student removed",
      description: `${deleteStudent.name} has been permanently removed.`,
    });
    setDeleteOpen(false);
    setDeleteStudent(null);
    setDeleteConfirmName("");
  };

  const handleViewPayments = (student: User) => {
    navigate(`/payments?student=${encodeURIComponent(student.name)}`);
  };

  const handleScheduleClass = (student: User) => {
    navigate(`/classes?schedule=${encodeURIComponent(student.id)}`);
    toast({
      title: "Schedule a class",
      description: `Open Manage Classes to create a session with ${student.name}.`,
    });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-heading">Students</h1>
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4 mr-2" />
            Add Student
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {studentList.map((s) => (
            <Card
              key={s.id}
              id={`student-${s.id}`}
              className="transition-all duration-300"
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <UserIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{s.name}</p>
                      <p className="text-xs text-muted-foreground">{s.email}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openPrefs(s)}
                      title="Regional preferences"
                    >
                      <Globe className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEdit(s)}
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openDeleteConfirm(s)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
                {s.bio && (
                  <p className="text-sm text-muted-foreground mb-2">{s.bio}</p>
                )}
                <div className="flex gap-1 flex-wrap mb-2">
                  {s.subjects?.map((sub) => (
                    <Badge key={sub} variant="secondary" className="text-xs">
                      {sub}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs text-muted-foreground">
                    Last online: {formatLastOnline(s.lastOnline)}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <Ticket className="h-3.5 w-3.5 text-primary" />
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => adjustBalance(s.id, -1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span
                      className={`text-sm font-heading min-w-[1.5rem] text-center ${(balances[s.id] ?? 0) <= 2 ? "text-destructive" : ""}`}
                    >
                      {balances[s.id] ?? 0}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => adjustBalance(s.id, 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => handleViewPayments(s)}
                  >
                    <CreditCard className="h-3 w-3 mr-1" />
                    Payment History
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 text-xs"
                    onClick={() => handleScheduleClass(s)}
                  >
                    <Calendar className="h-3 w-3 mr-1" />
                    Schedule Class
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add/Edit Student Dialog */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-heading">
                {editStudent ? "Edit Student" : "Add Student"}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Bio</Label>
                <Textarea
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Subjects (comma-separated)</Label>
                <Input
                  value={form.subjects}
                  onChange={(e) =>
                    setForm({ ...form, subjects: e.target.value })
                  }
                  placeholder="Mathematics, Physics"
                />
              </div>
              <Button onClick={handleSave} className="w-full">
                {editStudent ? "Save Changes" : "Add Student"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle className="font-heading">
                Delete Student
              </AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently remove{" "}
                <strong>{deleteStudent?.name}</strong> and all their associated
                data.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="space-y-2 py-2">
              <Label>
                Type <strong>"{deleteStudent?.name}"</strong> to confirm
              </Label>
              <Input
                value={deleteConfirmName}
                onChange={(e) => setDeleteConfirmName(e.target.value)}
                placeholder={deleteStudent?.name}
              />
            </div>
            <AlertDialogFooter>
              <AlertDialogCancel
                onClick={() => {
                  setDeleteOpen(false);
                  setDeleteConfirmName("");
                }}
              >
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                disabled={deleteConfirmName !== deleteStudent?.name}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Delete Permanently
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Student Preferences Dialog */}
        <Dialog open={prefsOpen} onOpenChange={setPrefsOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle className="font-heading">
                Preferences — {prefsStudent?.name}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Timezone</Label>
                <Select
                  value={prefs.timezone}
                  onValueChange={(v) => setPrefs({ ...prefs, timezone: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timezones.map((tz) => (
                      <SelectItem key={tz} value={tz}>
                        {tz.replace(/_/g, " ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Currency</Label>
                <Select
                  value={prefs.currency}
                  onValueChange={(v) => setPrefs({ ...prefs, currency: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Language</Label>
                <Select
                  value={prefs.language}
                  onValueChange={(v) => setPrefs({ ...prefs, language: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {languages.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Country</Label>
                <Select
                  value={prefs.country}
                  onValueChange={(v) => setPrefs({ ...prefs, country: v })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleSavePrefs} className="w-full">
                Save Preferences
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default Students;
