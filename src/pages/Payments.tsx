import { useState, useEffect } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/lib/auth-context";
import { classes } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CreditCard, Receipt, Globe, Mail, CheckCircle, ExternalLink, DollarSign, ArrowUpDown, Search, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams } from "react-router-dom";
import { StudentPopover } from "@/components/StudentPopover";

const currencies = [
  { code: "USD", symbol: "$", rate: 1 },
  { code: "EUR", symbol: "€", rate: 0.92 },
  { code: "GBP", symbol: "£", rate: 0.79 },
  { code: "JPY", symbol: "¥", rate: 149.5 },
  { code: "BGN", symbol: "лв", rate: 1.8 },
];

const mockInvoices = [
  { id: "INV-001", date: "2026-03-04", amount: 45, status: "paid", method: "stripe", subject: "Mathematics", student: "Alex Johnson" },
  { id: "INV-002", date: "2026-03-03", amount: 65, status: "paid", method: "paypal", subject: "Physics", student: "Maya Chen" },
  { id: "INV-003", date: "2026-03-02", amount: 45, status: "paid", method: "stripe", subject: "Mathematics", student: "Sofia Rodriguez" },
  { id: "INV-004", date: "2026-02-28", amount: 50, status: "paid", method: "stripe", subject: "Computer Science", student: "James Wilson" },
  { id: "INV-005", date: "2026-03-07", amount: 45, status: "pending", method: "stripe", subject: "Mathematics", student: "Alex Johnson" },
];

const Payments = () => {
  const { isTeacher } = useAuth();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [currency, setCurrency] = useState("USD");
  const curr = currencies.find((c) => c.code === currency)!;

  // Invoices filter state
  const [invoiceSearch, setInvoiceSearch] = useState(searchParams.get("student") || "");
  const [invoiceSortBy, setInvoiceSortBy] = useState<"date" | "amount" | "student">("date");
  const [invoiceSortOrder, setInvoiceSortOrder] = useState<"asc" | "desc">("desc");

  useEffect(() => {
    const student = searchParams.get("student");
    if (student) setInvoiceSearch(student);
  }, [searchParams]);

  const convert = (usd: number) => {
    const converted = usd * curr.rate;
    return curr.code === "JPY" ? Math.round(converted) : Number(converted.toFixed(2));
  };

  const totalRevenue = classes.filter((c) => c.status === "completed").reduce((s, c) => s + c.price, 0);
  const pendingAmount = mockInvoices.filter((i) => i.status === "pending").reduce((s, i) => s + i.amount, 0);

  const handleSendInvoice = (id: string) => {
    toast({ title: "Invoice sent", description: `Invoice ${id} has been emailed to the student.` });
  };

  const handleDownloadInvoice = (inv: typeof mockInvoices[0]) => {
    toast({ title: "Downloading invoice", description: `${inv.id} — ${inv.subject} (${inv.student}) is being downloaded.` });
  };

  // Filter and sort invoices
  const filteredInvoices = mockInvoices
    .filter((inv) => {
      if (!invoiceSearch) return true;
      return inv.student.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
        inv.id.toLowerCase().includes(invoiceSearch.toLowerCase()) ||
        inv.subject.toLowerCase().includes(invoiceSearch.toLowerCase());
    })
    .sort((a, b) => {
      const dir = invoiceSortOrder === "asc" ? 1 : -1;
      if (invoiceSortBy === "date") return dir * (new Date(a.date).getTime() - new Date(b.date).getTime());
      if (invoiceSortBy === "amount") return dir * (a.amount - b.amount);
      return dir * a.student.localeCompare(b.student);
    });

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-heading">Payments</h1>
            <p className="text-muted-foreground">Manage billing, invoices, and payment methods</p>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <Select value={currency} onValueChange={setCurrency}>
              <SelectTrigger className="w-[120px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                {currencies.map((c) => (
                  <SelectItem key={c.code} value={c.code}>{c.code} ({c.symbol})</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{isTeacher ? "Total Revenue" : "Total Spent"}</p>
                <p className="text-2xl font-heading">{curr.symbol}{convert(totalRevenue)}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Receipt className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-heading">{curr.symbol}{convert(pendingAmount)}</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center gap-4 p-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Payment Methods</p>
                <p className="text-2xl font-heading">2 active</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="invoices">
          <TabsList>
            <TabsTrigger value="invoices">Invoices</TabsTrigger>
            <TabsTrigger value="methods">Payment Methods</TabsTrigger>
          </TabsList>

          <TabsContent value="invoices">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Recent Invoices</CardTitle>
                <CardDescription>Automatic invoice emails are sent after each payment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search student, invoice ID, or subject..."
                      value={invoiceSearch}
                      onChange={(e) => setInvoiceSearch(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                  <Select value={invoiceSortBy} onValueChange={(v) => setInvoiceSortBy(v as any)}>
                    <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date">Sort by Date</SelectItem>
                      <SelectItem value="amount">Sort by Amount</SelectItem>
                      <SelectItem value="student">Sort by Student</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="icon" onClick={() => setInvoiceSortOrder(invoiceSortOrder === "asc" ? "desc" : "asc")}>
                    <ArrowUpDown className="h-4 w-4" />
                  </Button>
                </div>

                {/* Invoice list */}
                <div className="space-y-2">
                  {filteredInvoices.length === 0 ? (
                    <p className="text-sm text-muted-foreground py-4 text-center">No invoices found.</p>
                  ) : filteredInvoices.map((inv) => (
                    <div key={inv.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-muted/50 gap-2">
                      <div className="flex items-center gap-3">
                        <Receipt className="h-4 w-4 text-muted-foreground shrink-0" />
                        <div>
                          <p className="font-medium text-sm">{inv.id} — {inv.subject}</p>
                          <p className="text-xs text-muted-foreground">
                            {isTeacher ? <StudentPopover studentName={inv.student} /> : inv.student} · {inv.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-heading">{curr.symbol}{convert(inv.amount)}</span>
                        <Badge variant={inv.status === "paid" ? "secondary" : "default"} className="text-xs">{inv.status}</Badge>
                        <Badge variant="outline" className="text-xs capitalize">{inv.method}</Badge>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleDownloadInvoice(inv)} title="Download PDF">
                          <Download className="h-3.5 w-3.5" />
                        </Button>
                        {isTeacher && (
                          <Button variant="ghost" size="sm" onClick={() => handleSendInvoice(inv.id)}>
                            <Mail className="h-3.5 w-3.5 mr-1" />Email
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="methods">
            <Card>
              <CardHeader>
                <CardTitle className="font-heading">Connected Payment Methods</CardTitle>
                <CardDescription>Payments are processed securely via Stripe and PayPal</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#635BFF]/10 flex items-center justify-center">
                      <span className="font-bold text-[#635BFF] text-sm">S</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Stripe</p>
                      <p className="text-xs text-muted-foreground">•••• 4242 · Visa</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs"><CheckCircle className="h-3 w-3 mr-1" />Connected</Badge>
                    <Button variant="ghost" size="sm"><ExternalLink className="h-3.5 w-3.5" /></Button>
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#0070BA]/10 flex items-center justify-center">
                      <span className="font-bold text-[#0070BA] text-sm">P</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">PayPal</p>
                      <p className="text-xs text-muted-foreground">elena@tutoring.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs"><CheckCircle className="h-3 w-3 mr-1" />Connected</Badge>
                    <Button variant="ghost" size="sm"><ExternalLink className="h-3.5 w-3.5" /></Button>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">Multi-currency support is auto-detected based on your location. You can override it using the currency selector above.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
};

export default Payments;
