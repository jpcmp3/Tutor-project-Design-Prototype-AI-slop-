export type UserRole = "teacher" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
  age?: number;
  subjects?: string[];
  joinedAt: string;
  lastOnline?: string;
}

export interface ClassSession {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  date: string;
  time: string;
  duration: number;
  status: "upcoming" | "completed" | "cancelled";
  price: number;
  notes?: string;
  meetingLink?: string;
}

export interface GroupClass {
  id: string;
  subject: string;
  date: string;
  time: string;
  duration: number;
  price: number;
  spotsTotal: number;
  spotsTaken: number;
  description: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "booking" | "cancellation" | "payment" | "reminder" | "system";
  read: boolean;
  createdAt: string;
  deletedAt?: string;
}

export interface ClassType {
  id: string;
  name: string;
  description: string;
  duration: number;
  pricePerClass: number;
  packPrice?: number;
  packSize?: number;
  icon: string;
}

export const classTypes: ClassType[] = [
  { id: "ct1", name: "1-on-1 Tutoring", description: "Personalized one-on-one tutoring focused on your specific goals — exam prep, conversation practice, or building fundamentals.", duration: 60, pricePerClass: 45, packPrice: 200, packSize: 5, icon: "👩‍🏫" },
  { id: "ct2", name: "Exam Preparation", description: "Intensive exam-focused sessions covering key topics, practice problems, and test-taking strategies.", duration: 60, pricePerClass: 55, packPrice: 250, packSize: 5, icon: "📝" },
  { id: "ct3", name: "Homework Help", description: "Get help with specific homework assignments, projects, or problem sets. Quick and targeted assistance.", duration: 30, pricePerClass: 25, packPrice: 110, packSize: 5, icon: "📚" },
  { id: "ct4", name: "Group Study Session", description: "Small group sessions (2-4 students) for collaborative learning and discussion at a reduced rate.", duration: 60, pricePerClass: 30, packPrice: 135, packSize: 5, icon: "👥" },
  { id: "ct5", name: "Crash Course", description: "Intensive multi-topic review covering an entire unit or chapter in a single extended session.", duration: 90, pricePerClass: 75, packPrice: 340, packSize: 5, icon: "⚡" },
  { id: "ct6", name: "Project Mentoring", description: "Guidance on long-term projects, research papers, or portfolio work with milestone-based coaching.", duration: 60, pricePerClass: 50, packPrice: 225, packSize: 5, icon: "🎯" },
  { id: "ct7", name: "Foundation Building", description: "Strengthen core fundamentals with structured lessons designed for beginners or those who need a refresher.", duration: 60, pricePerClass: 40, packPrice: 180, packSize: 5, icon: "🧱" },
];

export const teacher: User = {
  id: "t1",
  name: "Elena Marchetti",
  email: "elena@tutoring.com",
  role: "teacher",
  bio: "Experienced tutor specializing in Mathematics, Physics, and Computer Science. 10+ years of teaching experience.",
  subjects: ["Mathematics", "Physics", "Computer Science"],
  joinedAt: "2023-01-15",
  lastOnline: "2026-03-11T09:45:00",
};

export const students: User[] = [
  { id: "s1", name: "Alex Johnson", email: "alex@email.com", role: "student", subjects: ["Mathematics"], joinedAt: "2024-03-10", bio: "High school junior preparing for AP Calculus.", lastOnline: "2026-03-11T08:30:00" },
  { id: "s2", name: "Maya Chen", email: "maya@email.com", role: "student", subjects: ["Physics", "Mathematics"], joinedAt: "2024-05-22", bio: "College freshman needing help with Physics 101.", lastOnline: "2026-03-10T19:15:00" },
  { id: "s3", name: "James Wilson", email: "james@email.com", role: "student", subjects: ["Computer Science"], joinedAt: "2024-08-01", bio: "Learning programming fundamentals.", lastOnline: "2026-03-11T07:00:00" },
  { id: "s4", name: "Sofia Rodriguez", email: "sofia@email.com", role: "student", subjects: ["Mathematics", "Computer Science"], joinedAt: "2024-09-15", bio: "Preparing for college entrance exams.", lastOnline: "2026-03-09T22:00:00" },
  { id: "s5", name: "Liam O'Brien", email: "liam@email.com", role: "student", subjects: ["Physics"], joinedAt: "2025-01-08", bio: "Graduate student needing advanced physics tutoring.", lastOnline: "2026-03-08T16:30:00" },
];

export const classes: ClassSession[] = [
  { id: "c1", studentId: "s1", studentName: "Alex Johnson", subject: "Mathematics", date: "2026-03-07", time: "10:00", duration: 60, status: "upcoming", price: 45, meetingLink: "https://meet.example.com/abc" },
  { id: "c2", studentId: "s2", studentName: "Maya Chen", subject: "Physics", date: "2026-03-07", time: "14:00", duration: 90, status: "upcoming", price: 65, meetingLink: "https://meet.example.com/def" },
  { id: "c3", studentId: "s3", studentName: "James Wilson", subject: "Computer Science", date: "2026-03-08", time: "11:00", duration: 60, status: "upcoming", price: 50 },
  { id: "c4", studentId: "s1", studentName: "Alex Johnson", subject: "Mathematics", date: "2026-03-04", time: "10:00", duration: 60, status: "completed", price: 45, notes: "Covered integration by parts." },
  { id: "c5", studentId: "s2", studentName: "Maya Chen", subject: "Physics", date: "2026-03-03", time: "14:00", duration: 90, status: "completed", price: 65, notes: "Reviewed Newton's laws." },
  { id: "c6", studentId: "s4", studentName: "Sofia Rodriguez", subject: "Mathematics", date: "2026-03-02", time: "16:00", duration: 60, status: "completed", price: 45 },
  { id: "c7", studentId: "s5", studentName: "Liam O'Brien", subject: "Physics", date: "2026-03-01", time: "09:00", duration: 60, status: "cancelled", price: 50 },
  { id: "c8", studentId: "s3", studentName: "James Wilson", subject: "Computer Science", date: "2026-02-28", time: "11:00", duration: 60, status: "completed", price: 50, notes: "Intro to React hooks." },
  { id: "c9", studentId: "s4", studentName: "Sofia Rodriguez", subject: "Computer Science", date: "2026-03-09", time: "15:00", duration: 60, status: "upcoming", price: 50 },
  { id: "c10", studentId: "s5", studentName: "Liam O'Brien", subject: "Physics", date: "2026-03-10", time: "09:00", duration: 90, status: "upcoming", price: 65 },
];

export const groupClasses: GroupClass[] = [
  { id: "g1", subject: "Mathematics", date: "2026-03-12", time: "10:00", duration: 60, price: 25, spotsTotal: 5, spotsTaken: 3, description: "Group problem-solving session — Algebra & Geometry" },
  { id: "g2", subject: "Physics", date: "2026-03-14", time: "14:00", duration: 90, price: 35, spotsTotal: 4, spotsTaken: 1, description: "Mechanics review — Newton's Laws & Energy" },
  { id: "g3", subject: "Computer Science", date: "2026-03-15", time: "11:00", duration: 60, price: 30, spotsTotal: 5, spotsTaken: 4, description: "Intro to React — Build your first component" },
  { id: "g4", subject: "Mathematics", date: "2026-03-18", time: "16:00", duration: 60, price: 25, spotsTotal: 5, spotsTaken: 0, description: "Calculus basics — Limits & Derivatives" },
];

export const notifications: Notification[] = [
  { id: "n1", title: "New Booking", message: "Alex Johnson booked a Mathematics class for March 7.", type: "booking", read: false, createdAt: "2026-03-06T08:00:00" },
  { id: "n2", title: "Payment Received", message: "$65 received from Maya Chen for Physics class.", type: "payment", read: false, createdAt: "2026-03-05T14:30:00" },
  { id: "n3", title: "Class Cancelled", message: "Liam O'Brien cancelled the Physics class on March 1.", type: "cancellation", read: true, createdAt: "2026-02-28T10:00:00" },
  { id: "n4", title: "Reminder", message: "You have 2 classes scheduled for tomorrow.", type: "reminder", read: true, createdAt: "2026-03-06T18:00:00" },
  { id: "n5", title: "New Student", message: "Sofia Rodriguez has joined the platform.", type: "system", read: true, createdAt: "2024-09-15T12:00:00" },
];

/** Prepaid class balances per student (studentId → remaining classes) */
export const studentClassBalances: Record<string, number> = {
  s1: 8,
  s2: 3,
  s3: 12,
  s4: 5,
  s5: 1,
};

export const subjects = ["Mathematics", "Physics", "Computer Science"];
export const timeSlots = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00", "17:00"];

/** Mock teacher availability for the booking calendar */
export const teacherAvailability: Record<string, { periods: { start: string; end: string }[] }> = {
  "2026-03-09": { periods: [{ start: "09:00", end: "12:00" }, { start: "14:00", end: "17:00" }] },
  "2026-03-10": { periods: [{ start: "10:00", end: "13:00" }] },
  "2026-03-11": { periods: [{ start: "09:00", end: "11:00" }, { start: "15:00", end: "18:00" }] },
  "2026-03-12": { periods: [{ start: "09:00", end: "12:00" }, { start: "13:00", end: "16:00" }] },
  "2026-03-13": { periods: [{ start: "10:00", end: "14:00" }] },
  "2026-03-14": { periods: [{ start: "09:00", end: "12:00" }] },
  "2026-03-16": { periods: [{ start: "09:00", end: "12:00" }, { start: "14:00", end: "17:00" }] },
  "2026-03-17": { periods: [{ start: "10:00", end: "13:00" }] },
  "2026-03-18": { periods: [{ start: "09:00", end: "12:00" }, { start: "14:00", end: "18:00" }] },
  "2026-03-19": { periods: [{ start: "11:00", end: "15:00" }] },
  "2026-03-20": { periods: [{ start: "09:00", end: "13:00" }] },
  "2026-03-23": { periods: [{ start: "09:00", end: "12:00" }, { start: "14:00", end: "17:00" }] },
  "2026-03-24": { periods: [{ start: "10:00", end: "14:00" }] },
  "2026-03-25": { periods: [{ start: "09:00", end: "12:00" }] },
  "2026-03-26": { periods: [{ start: "13:00", end: "17:00" }] },
  "2026-03-27": { periods: [{ start: "09:00", end: "12:00" }, { start: "14:00", end: "16:00" }] },
};
