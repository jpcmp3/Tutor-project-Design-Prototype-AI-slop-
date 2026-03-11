import { Link } from "react-router-dom";
import { BookOpen, ArrowLeft, AlertCircle, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const RefundPolicy = () => (
  <div className="min-h-screen bg-background">
    <nav className="border-b bg-background/80 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-3 max-w-4xl mx-auto">
        <Link to="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="font-heading text-lg">TutorHub</span>
        </Link>
        <Button variant="ghost" size="sm" asChild><Link to="/"><ArrowLeft className="h-4 w-4 mr-1" />Back</Link></Button>
      </div>
    </nav>
    <main className="max-w-4xl mx-auto px-6 py-12 space-y-8">
      <h1 className="text-4xl font-heading">Cancellation & Refund Policy</h1>
      <p className="text-muted-foreground text-sm">Last updated: March 8, 2026</p>

      <Card className="border-primary/30 bg-primary/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="font-heading text-lg mb-1">Quick Summary</p>
              <p className="text-muted-foreground text-sm">Cancel 24+ hours before → full refund. Cancel 12–24 hours before → 50% refund. Less than 12 hours or no-show → no refund.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <section className="space-y-4">
        <h2 className="text-xl font-heading">Cancellation Windows</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <Card>
            <CardContent className="p-5 text-center">
              <CheckCircle className="h-8 w-8 text-success mx-auto mb-2" />
              <p className="font-heading text-lg">24+ hours</p>
              <p className="text-sm text-muted-foreground">Full refund</p>
              <p className="text-xs text-muted-foreground mt-1">Processed within 3–5 business days</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 text-center">
              <AlertCircle className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="font-heading text-lg">12–24 hours</p>
              <p className="text-sm text-muted-foreground">50% refund</p>
              <p className="text-xs text-muted-foreground mt-1">Or reschedule at no extra cost</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 text-center">
              <XCircle className="h-8 w-8 text-destructive mx-auto mb-2" />
              <p className="font-heading text-lg">&lt;12 hours</p>
              <p className="text-sm text-muted-foreground">No refund</p>
              <p className="text-xs text-muted-foreground mt-1">Includes no-shows</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">Package Refunds</h2>
        <p className="text-muted-foreground leading-relaxed">For 5-lesson packages, unused lessons can be refunded at the individual lesson rate minus a 10% administration fee. Packages expire 90 days from purchase.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">Teacher-Initiated Cancellations</h2>
        <p className="text-muted-foreground leading-relaxed">If the teacher cancels a lesson, you will receive a full refund or free reschedule, regardless of timing. We'll notify you immediately via email and in-app notification.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">How to Cancel</h2>
        <p className="text-muted-foreground leading-relaxed">Go to your Dashboard → Upcoming Classes → click "Cancel" on the relevant lesson. You'll see the applicable refund amount before confirming. Refunds are processed to the original payment method.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">Disputes</h2>
        <p className="text-muted-foreground leading-relaxed">If you believe a refund was incorrectly denied, please contact support@tutorhub.com within 14 days. We'll review and respond within 48 hours.</p>
      </section>
    </main>
  </div>
);

export default RefundPolicy;
