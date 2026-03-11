import { Link } from "react-router-dom";
import { BookOpen, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const PrivacyPolicy = () => (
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
      <h1 className="text-4xl font-heading">Privacy Policy</h1>
      <p className="text-muted-foreground text-sm">Last updated: March 8, 2026</p>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">1. Data We Collect</h2>
        <p className="text-muted-foreground leading-relaxed">We collect personal information you provide when creating an account, including your name, email address, age, timezone, and language preferences. We also collect session data such as lesson history, payment records, and uploaded files.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">2. How We Use Your Data</h2>
        <p className="text-muted-foreground leading-relaxed">Your data is used to provide tutoring services, process payments, send invoices and class reminders, and improve our platform. We do not sell your data to third parties.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">3. Cookies</h2>
        <p className="text-muted-foreground leading-relaxed">We use essential cookies for authentication and preferences (theme, language). Analytics cookies are only used with your consent. You can manage cookie preferences at any time.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">4. GDPR Rights</h2>
        <p className="text-muted-foreground leading-relaxed">Under GDPR, you have the right to:</p>
        <ul className="list-disc list-inside text-muted-foreground space-y-1">
          <li>Access your personal data</li>
          <li>Request correction of inaccurate data</li>
          <li>Request deletion of your data ("right to be forgotten")</li>
          <li>Export your data in a portable format</li>
          <li>Withdraw consent at any time</li>
        </ul>
        <p className="text-muted-foreground leading-relaxed">To exercise these rights, go to Settings → Privacy or contact us at privacy@tutorhub.com.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">5. Data Retention</h2>
        <p className="text-muted-foreground leading-relaxed">We retain your data for as long as your account is active. Upon deletion request, all personal data is permanently removed within 30 days.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">6. Data Security</h2>
        <p className="text-muted-foreground leading-relaxed">We use industry-standard encryption (TLS/SSL) for data in transit and at rest. Uploaded files are scanned for malware before processing.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-heading">7. Contact</h2>
        <p className="text-muted-foreground leading-relaxed">For privacy-related inquiries, contact us at privacy@tutorhub.com or through the Settings page.</p>
      </section>
    </main>
  </div>
);

export default PrivacyPolicy;
