import { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ChevronLeft, ChevronRight, Plus, Trash2, Save } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { teacherAvailability } from "@/lib/mock-data";

interface Period {
  start: string;
  end: string;
}

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

function toTime(mins: number) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0");
}

function getDateKey(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function generateSlots(periods: Period[]) {
  const slots: string[] = [];
  periods.forEach((p) => {
    const start = toMinutes(p.start);
    const end = toMinutes(p.end);
    for (let t = start; t < end; t += 30) {
      slots.push(toTime(t));
    }
  });
  return slots;
}

const Availability = () => {
  const [excludedSlots, setExcludedSlots] = useState<Set<string>>(new Set());
  const { toast } = useToast();
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 2, 1));
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [availability, setAvailability] = useState<Record<string, { periods: Period[] }>>(
    () => ({ ...teacherAvailability })
  );

  const selectedKey = selectedDate ? getDateKey(selectedDate) : null;
  const periods = selectedKey ? availability[selectedKey]?.periods ?? [] : [];

  const calendarDays = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const blanks = Array.from({ length: firstDay }, () => null);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    return [...blanks, ...days];
  }, [currentMonth]);

  const monthLabel = currentMonth.toLocaleString("default", { month: "long", year: "numeric" });

  const changeMonth = (dir: number) => {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + dir, 1));
  };

  const selectDay = (day: number) => {
    setSelectedDate(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
    setExcludedSlots(new Set());
  };

  const setPeriods = (newPeriods: Period[]) => {
    if (!selectedKey) return;
    setAvailability((prev) => ({
      ...prev,
      [selectedKey]: { periods: newPeriods },
    }));
  };

  const addPeriod = () => {
    if (!selectedDate) {
      toast({ title: "Select a date first", variant: "destructive" });
      return;
    }
    setPeriods([...periods, { start: "09:00", end: "12:00" }]);
  };

  const removePeriod = (index: number) => {
    setPeriods(periods.filter((_, i) => i !== index));
  };

  const updatePeriod = (index: number, field: "start" | "end", value: string) => {
    const updated = periods.map((p, i) => (i === index ? { ...p, [field]: value } : p));
    setPeriods(updated);
  };

  const toggleSlot = (slot: string) => {
    setExcludedSlots((prev) => {
      const next = new Set(prev);
      if (next.has(slot)) next.delete(slot); else next.add(slot);
      return next;
    });
  };

  const slots = generateSlots(periods);
  const activeSlots = slots.filter((s) => !excludedSlots.has(s));

  const save = () => {
    if (!selectedDate) {
      toast({ title: "Select a date first", variant: "destructive" });
      return;
    }
    toast({ title: "Availability saved", description: `Saved ${activeSlots.length} slot(s) for ${selectedDate.toDateString()}.` });
  };

  const isSelectedDay = (day: number) => {
    if (!selectedDate) return false;
    return (
      selectedDate.getDate() === day &&
      selectedDate.getMonth() === currentMonth.getMonth() &&
      selectedDate.getFullYear() === currentMonth.getFullYear()
    );
  };

  const hasAvailability = (day: number) => {
    const key = getDateKey(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day));
    return availability[key]?.periods?.length > 0;
  };

  return (
    <DashboardLayout>
      <div>
        <h2 className="text-2xl font-heading font-bold mb-6">Set Availability</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <Button variant="ghost" size="icon" onClick={() => changeMonth(-1)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <CardTitle className="text-base">{monthLabel}</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => changeMonth(1)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 text-center text-xs text-muted-foreground mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1 text-sm">
                {calendarDays.map((day, i) =>
                  day === null ? (
                    <div key={`blank-${i}`} />
                  ) : (
                    <button
                      key={day}
                      onClick={() => selectDay(day)}
                      className={`p-2 rounded-lg transition-colors relative ${
                        isSelectedDay(day)
                          ? "bg-primary text-primary-foreground"
                          : "hover:bg-accent"
                      }`}
                    >
                      {day}
                      {hasAvailability(day) && !isSelectedDay(day) && (
                        <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                      )}
                    </button>
                  )
                )}
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle className="text-lg">
                  Availability for{" "}
                  <span className="text-primary">
                    {selectedDate ? selectedDate.toDateString() : "—"}
                  </span>
                </CardTitle>
                <Button variant="outline" size="sm" onClick={addPeriod}>
                  <Plus className="h-4 w-4 mr-1" /> Add Period
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {periods.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    {selectedDate ? "No availability set for this date." : "Select a date to set availability."}
                  </p>
                )}
                {periods.map((p, i) => (
                  <div key={i} className="flex gap-4 items-end">
                    <div className="flex-1">
                      <Label className="text-xs">Start</Label>
                      <Input
                        type="time"
                        value={p.start}
                        onChange={(e) => updatePeriod(i, "start", e.target.value)}
                      />
                    </div>
                    <div className="flex-1">
                      <Label className="text-xs">Finish</Label>
                      <Input
                        type="time"
                        value={p.end}
                        onChange={(e) => updatePeriod(i, "end", e.target.value)}
                      />
                    </div>
                    <Button variant="ghost" size="icon" onClick={() => removePeriod(i)} className="text-destructive hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>

              {slots.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-3 text-sm">Generated Slots ({activeSlots.length}/{slots.length}) — click to exclude</h4>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                    {slots.map((slot) => {
                      const excluded = excludedSlots.has(slot);
                      return (
                        <button
                          key={slot}
                          onClick={() => toggleSlot(slot)}
                          className={`border rounded-lg py-1.5 text-center text-sm transition-colors ${
                            excluded
                              ? "border-destructive/30 bg-destructive/10 text-muted-foreground line-through"
                              : "border-primary/30 bg-primary/10 text-foreground hover:bg-primary/20"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <Button onClick={save}>
                  <Save className="h-4 w-4 mr-2" /> Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Availability;
