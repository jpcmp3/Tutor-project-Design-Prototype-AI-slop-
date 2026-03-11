import { useState } from "react";
import { useAuth } from "@/lib/auth-context";
import { DashboardLayout } from "@/components/DashboardLayout";
import { classes, students, notifications, groupClasses, studentClassBalances } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Clock, Bell, TrendingUp, BookOpen, Ticket } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { StudentPopover } from "@/components/StudentPopover";
import {
  ChartContainer, ChartTooltip, ChartTooltipContent
} from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const StatCard = ({ icon: Icon, label, value, color, trend }: { icon: any; label: string; value: string; color: string; trend?: string }) => (
  <Card>
    <CardContent className="flex items-center gap-4 p-5">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-xl font-heading">{value}</p>
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-xs text-success">
          <TrendingUp className="h-3 w-3" />
          {trend}
        </div>
      )}
    </CardContent>
  </Card>
);

const revenueByMonth = [
  { month: "Oct", revenue: 280 },
  { month: "Nov", revenue: 320 },
  { month: "Dec", revenue: 295 },
  { month: "Jan", revenue: 410 },
  { month: "Feb", revenue: 380 },
  { month: "Mar", revenue: 205 },
];

const classesByWeek = [
  { week: "W1", count: 8 },
  { week: "W2", count: 12 },
  { week: "W3", count: 10 },
  { week: "W4", count: 14 },
];

const subjectDistribution = [
  { name: "Mathematics", value: 35, fill: "hsl(36 90% 50%)" },
  { name: "Physics", value: 30, fill: "hsl(200 60% 50%)" },
  { name: "Computer Science", value: 25, fill: "hsl(142 60% 40%)" },
  { name: "Other", value: 10, fill: "hsl(20 10% 50%)" },
];

const chartConfig = {
  revenue: { label: "Revenue", color: "hsl(var(--primary))" },
  count: { label: "Classes", color: "hsl(var(--primary))" },
};

const Dashboard = () => {
  const { user, isTeacher } = useAuth();
  const { toast } = useToast();
  const upcoming = classes.filter((c) => c.status === "upcoming");
  const myUpcoming = isTeacher ? upcoming : upcoming.filter((c) => c.studentId === user?.id);
  const completed = classes.filter((c) => c.status === "completed");
  const totalRevenue = completed.reduce((sum, c) => sum + c.price, 0);
  const totalMinutes = completed.reduce((sum, c) => sum + c.duration, 0);
  const unreadNotifs = notifications.filter((n) => !n.read).length;
  const classBalance = user ? (studentClassBalances[user.id] ?? 0) : 0;

  const [joinedGroups, setJoinedGroups] = useState<Set<string>>(new Set());

  const handleJoinGroup = (groupId: string, price: number) => {
    setJoinedGroups(new Set([...joinedGroups, groupId]));
    toast({ title: "Enrolled!", description: `You've been added to the group class. $${price} will be charged.` });
  };

  return (
    <DashboardLayout>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        <div>
          <h1 className="text-2xl font-heading">Welcome, {user?.name}</h1>
          <p className="text-sm text-muted-foreground">{isTeacher ? "Teaching overview" : "Learning overview"}</p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Calendar} label="Upcoming Classes" value={String(myUpcoming.length)} color="bg-primary/10 text-primary" />
          {isTeacher && <StatCard icon={Users} label="Active Students" value={String(students.length)} color="bg-accent/10 text-accent" trend="+2" />}
          {!isTeacher && <StatCard icon={Ticket} label="Classes Remaining" value={String(classBalance)} color={classBalance <= 2 ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"} />}
          {isTeacher ? (
            <StatCard icon={TrendingUp} label="Revenue" value={`$${totalRevenue}`} color="bg-success/10 text-success" trend="+12%" />
          ) : (
            <StatCard icon={Clock} label="Time in Classes" value={`${Math.round(totalMinutes / 60)}h ${totalMinutes % 60}m`} color="bg-success/10 text-success" />
          )}
          <StatCard icon={Bell} label="Unread" value={String(unreadNotifs)} color="bg-destructive/10 text-destructive" />
          {!isTeacher && <StatCard icon={BookOpen} label="Completed" value={String(completed.length)} color="bg-muted text-muted-foreground" />}
        </div>

        {/* Charts - teacher only gets all 3, student gets 2 */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-sm">{isTeacher ? "Revenue Trend" : "Learning Hours"}</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[180px] w-full">
                <BarChart data={revenueByMonth}>
                  <XAxis dataKey="month" tickLine={false} axisLine={false} fontSize={11} />
                  <YAxis tickLine={false} axisLine={false} fontSize={11} tickFormatter={(v) => isTeacher ? `$${v}` : `${v}m`} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-sm">Classes per Week</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[180px] w-full">
                <LineChart data={classesByWeek}>
                  <XAxis dataKey="week" tickLine={false} axisLine={false} fontSize={11} />
                  <YAxis tickLine={false} axisLine={false} fontSize={11} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line type="monotone" dataKey="count" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: "hsl(var(--primary))" }} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {isTeacher && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="font-heading text-sm">Subject Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[180px] w-full">
                  <PieChart>
                    <Pie data={subjectDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={65} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} fontSize={10}>
                      {subjectDistribution.map((entry, index) => (
                        <Cell key={index} fill={entry.fill} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Group Classes - student only */}
        {!isTeacher && (
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" /> Upcoming Group Classes
              </CardTitle>
              <p className="text-xs text-muted-foreground">Join a group session at a reduced rate</p>
            </CardHeader>
            <CardContent className="space-y-2">
              {groupClasses.map((g) => {
                const spotsLeft = g.spotsTotal - g.spotsTaken;
                const joined = joinedGroups.has(g.id);
                return (
                  <div key={g.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg bg-muted/50 gap-2">
                    <div>
                      <p className="font-medium text-sm">{g.subject}</p>
                      <p className="text-xs text-muted-foreground">{g.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{g.date} at {g.time} · {g.duration}min</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge variant={spotsLeft <= 1 ? "destructive" : "secondary"} className="text-xs">
                        {spotsLeft} spot{spotsLeft !== 1 ? "s" : ""} left
                      </Badge>
                      <span className="text-sm font-heading">${g.price}</span>
                      {joined ? (
                        <Badge className="text-xs">Enrolled</Badge>
                      ) : spotsLeft > 0 ? (
                        <Button size="sm" onClick={() => handleJoinGroup(g.id, g.price)}>Join & Pay</Button>
                      ) : (
                        <Button size="sm" disabled>Full</Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader className="pb-2"><CardTitle className="font-heading text-base">Upcoming Classes</CardTitle></CardHeader>
          <CardContent>
            {myUpcoming.length === 0 ? (
              <p className="text-muted-foreground text-sm">No upcoming classes.</p>
            ) : (
              <div className="space-y-2">
                {myUpcoming.map((c) => (
                  <div key={c.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{c.subject} {isTeacher ? <>with <StudentPopover studentName={c.studentName} studentId={c.studentId} /></> : ""}</p>
                        <p className="text-xs text-muted-foreground">{c.date} at {c.time} · {c.duration}min</p>
                      </div>
                    </div>
                    <Badge variant="secondary">${c.price}</Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </DashboardLayout>
  );
};

export default Dashboard;
