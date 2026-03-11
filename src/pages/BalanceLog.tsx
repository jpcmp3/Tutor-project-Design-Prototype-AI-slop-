import { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowUpDown, Plus, Minus, Ticket } from "lucide-react";
import { students } from "@/lib/mock-data";
import { StudentPopover } from "@/components/StudentPopover";

export interface BalanceLogEntry {
  id: string;
  studentId: string;
  studentName: string;
  previousBalance: number;
  newBalance: number;
  change: number;
  reason: string;
  timestamp: string;
}

// Mock log entries
const initialLog: BalanceLogEntry[] = [
  { id: "bl1", studentId: "s1", studentName: "Alex Johnson", previousBalance: 7, newBalance: 8, change: 1, reason: "Manual adjustment", timestamp: "2026-03-11T10:30:00" },
  { id: "bl2", studentId: "s2", studentName: "Maya Chen", previousBalance: 4, newBalance: 3, change: -1, reason: "Class completed", timestamp: "2026-03-10T14:00:00" },
  { id: "bl3", studentId: "s5", studentName: "Liam O'Brien", previousBalance: 2, newBalance: 1, change: -1, reason: "Class completed", timestamp: "2026-03-09T09:30:00" },
  { id: "bl4", studentId: "s3", studentName: "James Wilson", previousBalance: 10, newBalance: 12, change: 2, reason: "Package purchased", timestamp: "2026-03-08T16:00:00" },
  { id: "bl5", studentId: "s4", studentName: "Sofia Rodriguez", previousBalance: 6, newBalance: 5, change: -1, reason: "Class completed", timestamp: "2026-03-07T15:00:00" },
  { id: "bl6", studentId: "s1", studentName: "Alex Johnson", previousBalance: 6, newBalance: 7, change: 1, reason: "Manual adjustment", timestamp: "2026-03-06T11:00:00" },
  { id: "bl7", studentId: "s2", studentName: "Maya Chen", previousBalance: 5, newBalance: 4, change: -1, reason: "Class completed", timestamp: "2026-03-05T14:30:00" },
  { id: "bl8", studentId: "s4", studentName: "Sofia Rodriguez", previousBalance: 7, newBalance: 6, change: -1, reason: "Class completed", timestamp: "2026-03-04T16:00:00" },
];

const BalanceLog = () => {
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [filterStudent, setFilterStudent] = useState<string>("all");

  const filtered = useMemo(() => {
    let log = [...initialLog];
    if (filterStudent !== "all") {
      log = log.filter((e) => e.studentId === filterStudent);
    }
    log.sort((a, b) => {
      const diff = new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
      return sortOrder === "newest" ? diff : -diff;
    });
    return log;
  }, [sortOrder, filterStudent]);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-heading">Remaining Classes Log</h1>
            <p className="text-muted-foreground">Track all balance changes across students</p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={filterStudent} onValueChange={setFilterStudent}>
              <SelectTrigger className="w-[180px]"><SelectValue placeholder="All students" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All students</SelectItem>
                {students.map((s) => (
                  <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSortOrder(sortOrder === "newest" ? "oldest" : "newest")}
            >
              <ArrowUpDown className="h-4 w-4 mr-1" />
              {sortOrder === "newest" ? "Newest first" : "Oldest first"}
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-heading flex items-center gap-2">
              <Ticket className="h-5 w-5 text-primary" />
              Balance Changes ({filtered.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground">No log entries found.</p>
            ) : (
              filtered.map((entry) => (
                <div key={entry.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-muted/50 gap-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${entry.change > 0 ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                      {entry.change > 0 ? <Plus className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium">
                        <StudentPopover studentName={entry.studentName} studentId={entry.studentId} />
                      </p>
                      <p className="text-xs text-muted-foreground">{entry.reason}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="flex items-center gap-1.5 text-sm">
                        <span className="text-muted-foreground">{entry.previousBalance}</span>
                        <span className="text-muted-foreground">→</span>
                        <span className="font-heading">{entry.newBalance}</span>
                        <Badge variant={entry.change > 0 ? "secondary" : "destructive"} className="text-xs ml-1">
                          {entry.change > 0 ? `+${entry.change}` : entry.change}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {new Date(entry.timestamp).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BalanceLog;
