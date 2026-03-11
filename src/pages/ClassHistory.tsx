import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/lib/auth-context";
import { classes, ClassSession } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Star, Gift, AlertCircle, X, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";
import { StudentPopover } from "@/components/StudentPopover";

const statusColor = (s: string) => s === "completed" ? "secondary" : s === "cancelled" ? "destructive" : "default";

function getRefundInfo(classDate: string, classTime: string) {
  const classDateTime = new Date(`${classDate}T${classTime}:00`);
  const now = new Date("2026-03-11T12:00:00"); // mock current time
  const hoursUntil = (classDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);

  if (hoursUntil >= 24) return { percentage: 100, text: "Full refund (24+ hours notice)", variant: "secondary" as const };
  if (hoursUntil >= 12) return { percentage: 50, text: "50% refund (12–24 hours notice)", variant: "default" as const };
  return { percentage: 0, text: "No refund (less than 12 hours notice)", variant: "destructive" as const };
}

const ClassHistory = () => {
  const { user, isTeacher } = useAuth();
  const { toast } = useToast();
  const [myClasses, setMyClasses] = useState<ClassSession[]>(
    isTeacher ? classes : classes.filter((c) => c.studentId === user?.id)
  );
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewClassId, setReviewClassId] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [reviewedClasses, setReviewedClasses] = useState<Set<string>>(new Set());
  const [showPolicy, setShowPolicy] = useState(!isTeacher);

  // Cancel class state
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelClass, setCancelClass] = useState<ClassSession | null>(null);

  const completed = myClasses.filter((c) => c.status === "completed");
  const cancelled = myClasses.filter((c) => c.status === "cancelled");
  const upcoming = myClasses.filter((c) => c.status === "upcoming");
  const all = myClasses;

  const openReview = (classId: string) => {
    setReviewClassId(classId);
    setRating(5);
    setReviewText("");
    setReviewOpen(true);
  };

  const submitReview = () => {
    if (!reviewClassId) return;
    setReviewedClasses(new Set([...reviewedClasses, reviewClassId]));
    setReviewOpen(false);
    toast({
      title: "Review submitted! 🎉",
      description: "Thank you! You've earned a 5% discount on your next booking.",
    });
  };

  const openCancel = (cls: ClassSession) => {
    setCancelClass(cls);
    setCancelOpen(true);
  };

  const confirmCancel = () => {
    if (!cancelClass) return;
    setMyClasses(myClasses.map((c) => c.id === cancelClass.id ? { ...c, status: "cancelled" as const } : c));
    const refund = getRefundInfo(cancelClass.date, cancelClass.time);
    toast({
      title: "Class cancelled",
      description: `${cancelClass.subject} has been cancelled. ${refund.text}.`,
    });
    setCancelOpen(false);
    setCancelClass(null);
  };

  const ClassList = ({ items }: { items: typeof classes }) => (
    <div className="space-y-2">
      {items.length === 0 ? <p className="text-sm text-muted-foreground">No classes found.</p> : items.map((c) => {
        const refund = c.status === "upcoming" ? getRefundInfo(c.date, c.time) : null;
        return (
          <div key={c.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-muted/30 gap-2">
            <div>
              <p className="font-medium">{c.subject} {isTeacher ? <>{" — "}<StudentPopover studentName={c.studentName} studentId={c.studentId} /></> : ""}</p>
              <p className="text-sm text-muted-foreground">{c.date} at {c.time} · {c.duration}min</p>
              {c.notes && <p className="text-xs text-muted-foreground mt-1">Notes: {c.notes}</p>}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">${c.price}</span>
              <Badge variant={statusColor(c.status) as any}>{c.status}</Badge>
              {!isTeacher && c.status === "upcoming" && (
                <Button variant="outline" size="sm" className="text-destructive" onClick={() => openCancel(c)}>
                  <XCircle className="h-3.5 w-3.5 mr-1" />Cancel
                </Button>
              )}
              {!isTeacher && c.status === "completed" && !reviewedClasses.has(c.id) && (
                <Button variant="outline" size="sm" onClick={() => openReview(c.id)}>
                  <Star className="h-3.5 w-3.5 mr-1" />Review
                </Button>
              )}
              {!isTeacher && reviewedClasses.has(c.id) && (
                <Badge variant="secondary" className="text-xs gap-1"><Star className="h-3 w-3 fill-primary text-primary" />Reviewed</Badge>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-heading">{isTeacher ? "Class History" : "My Classes"}</h1>

        {showPolicy && (
          <Card className="border-primary/30 bg-primary/5">
            <CardContent className="flex items-center gap-3 p-4">
              <AlertCircle className="h-5 w-5 text-primary shrink-0" />
              <p className="text-sm text-muted-foreground flex-1">
                <strong>Cancellation:</strong> Cancel 24+ hours before for a full refund, 12–24 hours for 50%.{" "}
                <Link to="/refunds" className="text-primary hover:underline">View full policy</Link>
              </p>
              <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={() => setShowPolicy(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )}

        {!isTeacher && (
          <Card className="border-success/30 bg-success/5">
            <CardContent className="flex items-center gap-3 p-4">
              <Gift className="h-5 w-5 text-success shrink-0" />
              <p className="text-sm text-muted-foreground">
                <strong>Leave a review</strong> on completed lessons and receive a <strong>5% discount</strong> on your next booking!
              </p>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardContent className="pt-6">
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">All ({all.length})</TabsTrigger>
                {!isTeacher && <TabsTrigger value="upcoming">Upcoming ({upcoming.length})</TabsTrigger>}
                <TabsTrigger value="completed">Completed ({completed.length})</TabsTrigger>
                <TabsTrigger value="cancelled">Cancelled ({cancelled.length})</TabsTrigger>
              </TabsList>
              <TabsContent value="all"><ClassList items={all} /></TabsContent>
              {!isTeacher && <TabsContent value="upcoming"><ClassList items={upcoming} /></TabsContent>}
              <TabsContent value="completed"><ClassList items={completed} /></TabsContent>
              <TabsContent value="cancelled"><ClassList items={cancelled} /></TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Review Dialog */}
      <Dialog open={reviewOpen} onOpenChange={setReviewOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle className="font-heading">Leave a Review</DialogTitle></DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Rating</Label>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} onClick={() => setRating(s)} className="p-1">
                    <Star className={`h-6 w-6 ${s <= rating ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Your Review</Label>
              <Textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="How was your lesson? What did you enjoy?" />
            </div>
            <div className="p-3 rounded-lg bg-success/10 border border-success/20 text-sm text-muted-foreground flex items-center gap-2">
              <Gift className="h-4 w-4 text-success shrink-0" />
              You'll receive a <strong className="text-foreground">5% discount code</strong> after submitting!
            </div>
            <Button onClick={submitReview} className="w-full">Submit Review</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Cancel Class Dialog */}
      <AlertDialog open={cancelOpen} onOpenChange={setCancelOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-heading">Cancel Class</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel <strong>{cancelClass?.subject}</strong> on {cancelClass?.date} at {cancelClass?.time}?
            </AlertDialogDescription>
          </AlertDialogHeader>
          {cancelClass && (
            <div className="py-2">
              {(() => {
                const refund = getRefundInfo(cancelClass.date, cancelClass.time);
                return (
                  <div className={`p-3 rounded-lg border ${refund.percentage === 100 ? "bg-success/10 border-success/20" : refund.percentage === 50 ? "bg-primary/10 border-primary/20" : "bg-destructive/10 border-destructive/20"}`}>
                    <p className="text-sm font-medium">Refund: {refund.percentage}%</p>
                    <p className="text-xs text-muted-foreground">{refund.text}</p>
                    {refund.percentage > 0 && (
                      <p className="text-sm font-heading mt-1">
                        Refund amount: ${(cancelClass.price * refund.percentage / 100).toFixed(2)}
                      </p>
                    )}
                  </div>
                );
              })()}
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Class</AlertDialogCancel>
            <AlertDialogAction onClick={confirmCancel} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Cancel Class
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </DashboardLayout>
  );
};

export default ClassHistory;
