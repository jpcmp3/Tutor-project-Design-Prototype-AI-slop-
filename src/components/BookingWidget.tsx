import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Clock,
  Users,
  Globe,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/* ─── types ─── */

interface TimeSlot {
  start: string;
  end: string;
}

interface DayAvailability {
  periods: TimeSlot[];
}

export interface BookingWidgetProps {
  title: string;
  durationLabel: string;
  description: string;
  teacherName: string;
  teacherAvatar?: string;
  availability: Record<string, DayAvailability>;
  showDetailsStep?: boolean;
  onConfirm?: (data: {
    date: string;
    time: string;
    name?: string;
    email?: string;
    level?: string;
  }) => void;
  compact?: boolean;
  showGroupOption?: boolean;
}

/* ─── helpers ─── */

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

const toTimeStr = (mins: number) =>
  `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const COMMON_TIMEZONES = [
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Sofia",
  "Europe/Moscow",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Asia/Seoul",
  "Australia/Sydney",
  "Pacific/Auckland",
];

function getTimezoneLabel(tz: string) {
  try {
    const offset =
      new Intl.DateTimeFormat("en", {
        timeZone: tz,
        timeZoneName: "shortOffset",
      })
        .formatToParts(new Date())
        .find((p) => p.type === "timeZoneName")?.value || "";
    return `${tz.replace(/_/g, " ")} (${offset})`;
  } catch {
    return tz;
  }
}

/* ─── component ─── */

export function BookingWidget({
  title,
  durationLabel,
  description,
  teacherName,
  teacherAvatar,
  availability,
  showDetailsStep = true,
  onConfirm,
  compact = false,
  showGroupOption = false,
}: BookingWidgetProps) {
  const [step, setStep] = useState(1);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [level, setLevel] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [isGroup, setIsGroup] = useState(false);

  const detectedTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const [timezone, setTimezone] = useState(detectedTz);

  const allTimezones = useMemo(() => {
    const set = new Set(COMMON_TIMEZONES);
    set.add(detectedTz);
    return Array.from(set).sort();
  }, [detectedTz]);

  const totalSteps = showDetailsStep ? 3 : 2;

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const monthLabel = currentMonth.toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  const dateKey = (d: Date) => d.toISOString().split("T")[0];

  const slots = useMemo(() => {
    if (!selectedDate) return [];
    const key = dateKey(selectedDate);
    const data = availability[key];
    if (!data) return [];
    const result: string[] = [];
    data.periods.forEach((p) => {
      const s = toMinutes(p.start);
      const e = toMinutes(p.end);
      for (let t = s; t < e; t += 30) result.push(toTimeStr(t));
    });
    return result;
  }, [selectedDate, availability]);

  const changeMonth = (dir: number) => {
    setCurrentMonth(new Date(year, month + dir, 1));
  };

  const goToToday = () => setCurrentMonth(new Date());

  const selectDate = (day: number) => {
    const d = new Date(year, month, day);
    setSelectedDate(d);
    setSelectedTime(null);
    setStep(2);
  };

  const selectTime = (t: string) => {
    setSelectedTime(t);
    if (showDetailsStep) {
      setStep(3);
    } else {
      handleConfirm(t);
    }
  };

  const handleConfirm = (time?: string) => {
    setConfirmed(true);
    onConfirm?.({
      date: selectedDate ? dateKey(selectedDate) : "",
      time: time || selectedTime || "",
      ...(showDetailsStep ? { name, email, level } : {}),
    });
  };

  const stepLabels = showDetailsStep
    ? ["Date", "Time", "Details"]
    : ["Date", "Time"];

  const TimezoneDropdown = () => (
    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <Globe className="h-3.5 w-3.5 shrink-0" />
      <Select value={timezone} onValueChange={setTimezone}>
        <SelectTrigger className="h-7 text-xs border-none bg-transparent shadow-none px-1 w-auto min-w-[180px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent className="max-h-60">
          {allTimezones.map((tz) => (
            <SelectItem key={tz} value={tz} className="text-xs">
              {getTimezoneLabel(tz)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );

  if (confirmed) {
    return (
      <div className={`bg-card rounded-2xl shadow-lg overflow-hidden border`}>
        <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <CheckCircle className="h-16 w-16 text-primary mb-4 mx-auto" />
          </motion.div>
          <h2 className="text-2xl font-heading mb-2">Booking Confirmed!</h2>
          <p className="text-muted-foreground text-sm mb-1">
            {title} with {teacherName}
          </p>
          <p className="text-sm font-medium">
            {selectedDate?.toLocaleDateString([], {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}{" "}
            at {selectedTime}
          </p>
          <Button
            className="mt-6 rounded-full"
            onClick={() => {
              setConfirmed(false);
              setStep(1);
              setSelectedDate(null);
              setSelectedTime(null);
            }}
          >
            Book Another
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`bg-card rounded-2xl shadow-lg overflow-hidden border grid ${compact ? "grid-cols-1" : "md:grid-cols-2"}`}
    >
      {/* LEFT PANEL */}
      {!compact && (
        <div className="pt-8 pl-9 bg-muted/50 border-r flex justify-left">
          <div className="flex flex-col items-start">
            <img
              src="/pfp.jpg"
              alt="Jellyfish"
              className="w-36 h-36 rounded-full object-cover shadow-md"
            />
            <h2 className="text-lg font-heading font-bold mt-4">{title}</h2>
            <div className="mt-1 inline-block px-3 py-0.5 rounded-full text-xs bg-primary/10 text-primary font-medium">
              {durationLabel}
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mt-4 pr-8">
              {description}
            </p>
          </div>
        </div>
      )}
      {/* RIGHT PANEL */}
      <div className={compact ? "p-5" : "p-6"}>
        {/* Progress */}
        <div className="flex gap-4 text-sm mb-6">
          {stepLabels.map((label, i) => (
            <div
              key={label}
              className={`font-medium transition-colors ${i + 1 <= step ? "text-primary" : "text-muted-foreground/40"}`}
            >
              {i + 1}. {label}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* STEP 1 — Calendar */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="text-lg font-heading font-bold mb-4">
                Select a Date
              </h3>

              <div className="flex items-center justify-between mb-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="rounded-full text-xs h-7 px-3"
                  onClick={goToToday}
                >
                  Today
                </Button>
                <span className="text-sm font-heading font-semibold">
                  {monthLabel}
                </span>
                <div className="flex gap-1">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7 rounded-full"
                    onClick={() => changeMonth(-1)}
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7 rounded-full"
                    onClick={() => changeMonth(1)}
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 text-center text-xs text-muted-foreground mb-1">
                {DAYS.map((d) => (
                  <div key={d}>{d}</div>
                ))}
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1 text-sm">
                {Array.from({ length: firstDay }).map((_, i) => (
                  <div key={`e${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const d = new Date(year, month, day);
                  const key = dateKey(d);
                  const hasSlots = !!availability[key];
                  const isToday =
                    today.getFullYear() === year &&
                    today.getMonth() === month &&
                    today.getDate() === day;

                  return (
                    <button
                      key={day}
                      onClick={() => hasSlots && selectDate(day)}
                      disabled={!hasSlots}
                      className={`relative flex flex-col items-center justify-center p-1.5 rounded-lg transition-colors
                        ${hasSlots ? "hover:bg-primary/10 cursor-pointer" : "text-muted-foreground/30 cursor-not-allowed"}
                        ${isToday ? "ring-2 ring-primary font-semibold" : ""}
                      `}
                    >
                      <span>{day}</span>
                      {hasSlots && (
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 2 — Time */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                variant="outline"
                size="sm"
                className="rounded-full text-xs mb-4 h-7 px-3"
                onClick={() => setStep(1)}
              >
                <ChevronLeft className="h-3 w-3 mr-1" /> Back
              </Button>
              <h3 className="text-lg font-heading font-bold mb-1">
                Select a Time
              </h3>
              <p className="text-sm text-muted-foreground mb-5">
                {selectedDate?.toLocaleDateString([], {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })}
              </p>

              {slots.length === 0 ? (
                <p className="text-muted-foreground text-sm">
                  No availability on this date.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {slots.map((t) => (
                    <button
                      key={t}
                      onClick={() => selectTime(t)}
                      className={`border rounded-lg py-2 text-sm transition-colors hover:bg-primary/10 hover:border-primary/30
                        ${selectedTime === t ? "bg-primary text-primary-foreground border-primary" : "border-border"}
                      `}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-5">
                <TimezoneDropdown />
              </div>
            </motion.div>
          )}

          {/* STEP 3 — Details */}
          {step === 3 && showDetailsStep && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
            >
              <Button
                variant="outline"
                size="sm"
                className="rounded-full text-xs mb-4 h-7 px-3"
                onClick={() => setStep(2)}
              >
                <ChevronLeft className="h-3 w-3 mr-1" /> Back
              </Button>
              <h3 className="text-lg font-heading font-bold mb-4">
                Your Details
              </h3>
              <p className="text-sm text-muted-foreground mb-5">
                Booking:{" "}
                {selectedDate?.toLocaleDateString([], {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                })}{" "}
                at {selectedTime}
              </p>

              <div className="space-y-3">
                <Input
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                  placeholder="Your level in the language"
                  value={level}
                  onChange={(e) => setLevel(e.target.value)}
                />

                {showGroupOption && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm flex-1">Group class</span>
                    <button
                      onClick={() => setIsGroup(!isGroup)}
                      className={`w-9 h-5 rounded-full transition-colors flex items-center px-0.5 ${isGroup ? "bg-primary" : "bg-muted-foreground/30"}`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full bg-white transition-transform ${isGroup ? "translate-x-4" : ""}`}
                      />
                    </button>
                  </div>
                )}

                <Button
                  onClick={() => handleConfirm()}
                  className="w-full rounded-lg"
                  size="lg"
                  disabled={!name || !email}
                >
                  Confirm Booking
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
