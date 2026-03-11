import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Download, Trash2, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const timezones = [
  "UTC", "America/New_York", "America/Chicago", "America/Denver", "America/Los_Angeles",
  "Europe/London", "Europe/Paris", "Europe/Berlin", "Europe/Sofia",
  "Asia/Tokyo", "Asia/Shanghai", "Asia/Kolkata", "Australia/Sydney",
];

const currencies = ["USD", "EUR", "GBP", "JPY", "BGN"];
const languages = ["English", "日本語", "Български", "Français", "العربية"];
const countries = ["United States", "United Kingdom", "Japan", "Bulgaria", "France", "Germany", "Spain", "Italy", "Canada", "Australia"];

const Settings = () => {
  const { user, isTeacher } = useAuth();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get("tab") || "profile");
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [bio, setBio] = useState(user?.bio || "");
  const [age, setAge] = useState<string>(user?.age?.toString() || "");
  const [timezone, setTimezone] = useState("Asia/Tokyo");
  const [currency, setCurrency] = useState("USD");
  const [language, setLanguage] = useState("English");
  const [country, setCountry] = useState("Japan");

  // Granular notification toggles
  const [emailNewBooking, setEmailNewBooking] = useState(true);
  const [emailCancellation, setEmailCancellation] = useState(true);
  const [emailPayment, setEmailPayment] = useState(true);
  const [emailReminder, setEmailReminder] = useState(true);
  const [emailNewStudent, setEmailNewStudent] = useState(isTeacher);
  const [emailReview, setEmailReview] = useState(true);
  const [pushNewBooking, setPushNewBooking] = useState(false);
  const [pushReminder, setPushReminder] = useState(true);
  const [pushCancellation, setPushCancellation] = useState(true);
  const [pushPayment, setPushPayment] = useState(false);

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab) setActiveTab(tab);
  }, [searchParams]);

  const handleSave = () => toast({ title: "Settings saved", description: "Your changes have been applied." });

  const handleExportData = () => {
    toast({ title: "Data export started", description: "You'll receive an email with your data within 24 hours." });
  };

  const handleDeleteAccount = () => {
    toast({ title: "Account deletion requested", description: "Your account will be deleted within 30 days. Check your email to confirm.", variant: "destructive" });
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl space-y-6">
        <h1 className="text-3xl font-heading">Settings</h1>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="flex-wrap">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader><CardTitle className="font-heading">Profile</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Name</Label><Input value={name} onChange={(e) => setName(e.target.value)} /></div>
                <div className="space-y-2"><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
                <div className="space-y-2"><Label>Age</Label><Input type="number" min="5" max="120" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Your age" /></div>
                <div className="space-y-2"><Label>Bio</Label><Textarea value={bio} onChange={(e) => setBio(e.target.value)} /></div>
                <Button onClick={handleSave}>Save Changes</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Regional Preferences</CardTitle>
                <CardDescription>Set your timezone, currency, language, and country</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Timezone</Label>
                  <Select value={timezone} onValueChange={setTimezone}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{timezones.map((tz) => <SelectItem key={tz} value={tz}>{tz.replace(/_/g, " ")}</SelectItem>)}</SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground">All class times will be shown in this timezone</p>
                </div>
                <div className="space-y-2">
                  <Label>Currency</Label>
                  <Select value={currency} onValueChange={setCurrency}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{currencies.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Language</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{languages.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Country</Label>
                  <Select value={country} onValueChange={setCountry}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{countries.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <Button onClick={handleSave}>Save Preferences</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Notification Preferences</CardTitle>
                <CardDescription>Choose exactly which notifications you receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <p className="font-medium text-sm mb-3">Email Notifications</p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div><p className="text-sm">New booked classes</p><p className="text-xs text-muted-foreground">When a class is booked or confirmed</p></div>
                      <Switch checked={emailNewBooking} onCheckedChange={setEmailNewBooking} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div><p className="text-sm">Cancellations</p><p className="text-xs text-muted-foreground">When a class is cancelled</p></div>
                      <Switch checked={emailCancellation} onCheckedChange={setEmailCancellation} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div><p className="text-sm">Payment receipts</p><p className="text-xs text-muted-foreground">Invoice emails after payment</p></div>
                      <Switch checked={emailPayment} onCheckedChange={setEmailPayment} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div><p className="text-sm">Class reminders</p><p className="text-xs text-muted-foreground">Reminder 1 hour before class</p></div>
                      <Switch checked={emailReminder} onCheckedChange={setEmailReminder} />
                    </div>
                    {isTeacher && (
                      <div className="flex items-center justify-between">
                        <div><p className="text-sm">New registered students</p><p className="text-xs text-muted-foreground">When a new student joins the platform</p></div>
                        <Switch checked={emailNewStudent} onCheckedChange={setEmailNewStudent} />
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <div><p className="text-sm">Reviews & feedback</p><p className="text-xs text-muted-foreground">When a student leaves a review</p></div>
                      <Switch checked={emailReview} onCheckedChange={setEmailReview} />
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-medium text-sm mb-3">Push Notifications</p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div><p className="text-sm">New bookings</p><p className="text-xs text-muted-foreground">Browser notification for new bookings</p></div>
                      <Switch checked={pushNewBooking} onCheckedChange={setPushNewBooking} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div><p className="text-sm">Class reminders</p><p className="text-xs text-muted-foreground">Push alert before class starts</p></div>
                      <Switch checked={pushReminder} onCheckedChange={setPushReminder} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div><p className="text-sm">Cancellations</p><p className="text-xs text-muted-foreground">Immediate alert on cancellations</p></div>
                      <Switch checked={pushCancellation} onCheckedChange={setPushCancellation} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div><p className="text-sm">Payments</p><p className="text-xs text-muted-foreground">Payment confirmations</p></div>
                      <Switch checked={pushPayment} onCheckedChange={setPushPayment} />
                    </div>
                  </div>
                </div>

                <Button onClick={handleSave}>Save Preferences</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing">
            <Card>
              <CardHeader><CardTitle className="font-heading">Billing</CardTitle></CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">Payment integration will be available when connected to a backend. This is a prototype view.</p>
                <div className="mt-4 p-4 rounded-lg bg-muted/50">
                  <p className="font-medium">Current Plan: Free Prototype</p>
                  <p className="text-sm text-muted-foreground">Connect to Lovable Cloud to enable real payments.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="privacy">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading flex items-center gap-2"><Shield className="h-5 w-5" /> Privacy & Data</CardTitle>
                <CardDescription>Manage your data and privacy settings (GDPR compliant)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <p className="font-medium text-sm">Export Your Data</p>
                    <p className="text-xs text-muted-foreground">Download all your personal data in JSON format</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={handleExportData}>
                    <Download className="h-4 w-4 mr-1" />Export
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border border-destructive/30">
                  <div>
                    <p className="font-medium text-sm">Delete Account</p>
                    <p className="text-xs text-muted-foreground">Permanently delete your account and all associated data</p>
                  </div>
                  <Button variant="destructive" size="sm" onClick={handleDeleteAccount}>
                    <Trash2 className="h-4 w-4 mr-1" />Delete
                  </Button>
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <p>Your rights under GDPR include access, correction, deletion, and portability of your data.</p>
                  <p>Read our <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link> and <Link to="/refunds" className="text-primary hover:underline">Refund Policy</Link>.</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
