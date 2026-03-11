import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import ReactCountryFlag from "react-country-flag";
import {
  BookOpen,
  Calendar,
  Star,
  Globe,
  ChevronDown,
  GraduationCap,
  Briefcase,
  Coffee,
  FileCheck,
  Baby,
  Users,
  CheckCircle,
  ArrowRight,
  MapPin,
  Languages,
  Menu,
  X,
  Info,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BookingWidget } from "@/components/BookingWidget";
import { teacherAvailability, teacher } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

/* ─── data ─── */

const services = [
  {
    icon: Baby,
    title: "Children (6–14)",
    desc: "Fun, engaging lessons tailored to their age and interests.",
  },
  {
    icon: Users,
    title: "Adults (14+)",
    desc: "Flexible lessons for conversation, travel, work, or exams.",
  },
  {
    icon: GraduationCap,
    title: "Exam Prep",
    desc: "TOEFL, JLPT, Cambridge — structured plans with practice tests.",
  },
  {
    icon: Briefcase,
    title: "Business",
    desc: "Meetings, emails, interviews — Business English, French & Arabic.",
  },
  {
    icon: Coffee,
    title: "Casual",
    desc: "Relaxed conversation-based lessons at your own pace.",
  },
  {
    icon: FileCheck,
    title: "Proofreading",
    desc: "Grammar correction and polishing for emails, essays or resumes.",
  },
];

const testimonials = [
  {
    name: "Yuki T.",
    location: "Tokyo",
    text: "Toshi helped me pass JLPT N3 on my first attempt!",
  },
  {
    name: "Marco P.",
    location: "Milan",
    text: "Business English lessons gave me confidence to lead meetings.",
  },
  {
    name: "Sophie L.",
    location: "Paris",
    text: "My daughter looks forward to every lesson. Learning feels like play!",
  },
  {
    name: "Anna K.",
    location: "Berlin",
    text: "The proofreading service saved my university application.",
  },
];

const faqs = [
  {
    q: "How do I book my first lesson?",
    a: "Create an account, choose your lesson type, pick a date and time, and confirm. You'll receive a confirmation email with a video link.",
  },
  {
    q: "What languages do you teach?",
    a: "Japanese, English and Bulgarian. Business lessons also include French and Arabic.",
  },
  {
    q: "Can I cancel or reschedule?",
    a: "24+ hours before = full refund. 12–24 hours = 50%. Less than 12 hours = no refund.",
  },
  {
    q: "Do you offer group classes?",
    a: "Yes! Group classes (2–5 students) at 30% off per student.",
  },
  {
    q: "Do you offer trial lessons?",
    a: "Yes, your first 30-minute lesson is available at a discounted rate.",
  },
  {
    q: "I have a different question. How can I contact you?",
    a: "You can contact me at support@tutor.com.",
  },
];

type PricingToggle = "single" | "package" | "custom";
type DurationToggle = "30" | "60";

const pricingBase: Record<string, Record<DurationToggle, number>> = {
  exam: { "30": 30, "60": 50 },
  standard: { "30": 20, "60": 35 },
  pro: { "30": 35, "60": 55 },
};

const packageSize = 5;
const packageDiscount = 0.1;

const getCustomDiscount = (count: number) => {
  if (count >= 20) return 0.2;
  if (count >= 10) return 0.15;
  if (count >= 5) return 0.1;
  if (count >= 3) return 0.05;
  return 0;
};

const currencyOptions = [
  { code: "USD", symbol: "$", rate: 1 },
  { code: "EUR", symbol: "€", rate: 0.92 },
  { code: "GBP", symbol: "£", rate: 0.79 },
  { code: "JPY", symbol: "¥", rate: 149.5 },
  { code: "BGN", symbol: "лв", rate: 1.8 },
];

/* ─── sub-components ─── */

const LanguageSelector = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="sm" className="gap-1.5">
        <Globe className="h-4 w-4" /> EN <ChevronDown className="h-3 w-3" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent align="end">
      <DropdownMenuItem>🇬🇧 English</DropdownMenuItem>
      <DropdownMenuItem>🇯🇵 日本語</DropdownMenuItem>
      <DropdownMenuItem>🇧🇬 Български</DropdownMenuItem>
      <DropdownMenuItem>🇨🇳 中文</DropdownMenuItem>
      <DropdownMenuItem>🇪🇸 Español</DropdownMenuItem>
      <DropdownMenuItem>🇵🇹 Português</DropdownMenuItem>
      <DropdownMenuItem>🇷🇺 Русский</DropdownMenuItem>
      <DropdownMenuItem>🇫🇷 Français</DropdownMenuItem>
      <DropdownMenuItem>🇩🇪 German</DropdownMenuItem>
      <DropdownMenuItem>🇮🇹 Italian</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
);

const PricingCard = ({
  title,
  description,
  icon: Icon,
  basePrices,
  features,
  featured,
  currency,
  pricingType,
}: {
  title: string;
  description: string;
  icon: any;
  basePrices: Record<DurationToggle, number>;
  features: string[];
  featured?: boolean;
  currency: (typeof currencyOptions)[0];
  pricingType: PricingToggle;
}) => {
  const [duration, setDuration] = useState<DurationToggle>("60");
  const [customCount, setCustomCount] = useState(10);

  const basePrice = basePrices[duration];
  let totalPrice: number;
  let unit: string;
  let discountLabel: string | null = null;

  if (pricingType === "single") {
    totalPrice = basePrice;
    unit = "/ lesson";
  } else if (pricingType === "package") {
    totalPrice = Math.round(basePrice * packageSize * (1 - packageDiscount));
    unit = `/ ${packageSize} lessons`;
    discountLabel = `${Math.round(packageDiscount * 100)}% off`;
  } else {
    const disc = getCustomDiscount(customCount);
    totalPrice = Math.round(basePrice * customCount * (1 - disc));
    unit = `/ ${customCount} lessons`;
    discountLabel = disc > 0 ? `${Math.round(disc * 100)}% off` : null;
  }

  const converted =
    currency.code === "JPY"
      ? Math.round(totalPrice * currency.rate)
      : Number((totalPrice * currency.rate).toFixed(2));

  return (
    <Card
      className={`h-full text-center transition-all duration-300 hover:-translate-y-1 ${featured ? "border-primary shadow-lg relative" : "hover:shadow-lg border-border/50"}`}
    >
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <Badge className="bg-primary text-primary-foreground rounded-full px-3 text-xs">
            Popular
          </Badge>
        </div>
      )}
      <CardHeader className={featured ? "pt-8" : ""}>
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-2 text-primary">
          <Icon className="h-5 w-5" />
        </div>
        <CardTitle className="text-base">{title}</CardTitle>
        <CardDescription className="text-xs">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="inline-flex rounded-full border p-0.5 bg-muted/50 mb-4">
          <button
            onClick={() => setDuration("30")}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${duration === "30" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            30 min
          </button>
          <button
            onClick={() => setDuration("60")}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${duration === "60" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
          >
            60 min
          </button>
        </div>

        {pricingType === "custom" && (
          <div className="mb-3">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Input
                type="number"
                min={1}
                max={100}
                value={customCount}
                onChange={(e) =>
                  setCustomCount(Math.max(1, Number(e.target.value)))
                }
                className="w-16 text-center text-xs h-7"
              />
              <span className="text-xs text-muted-foreground">lessons</span>
            </div>
            {discountLabel && (
              <p className="text-xs text-primary font-medium">
                {discountLabel} applied
              </p>
            )}
            <p className="text-[10px] text-muted-foreground mt-0.5">
              3+=5% · 5+=10% · 10+=15% · 20+=20%
            </p>
          </div>
        )}
        {pricingType === "package" && discountLabel && (
          <p className="text-xs text-primary font-medium mb-2">
            {discountLabel}
          </p>
        )}

        <div className="mb-4">
          <span className="text-4xl font-heading text-foreground">
            {currency.symbol}
            {converted}
          </span>
          <span className="text-muted-foreground text-xs ml-1">{unit}</span>
        </div>
        <ul className="text-xs text-muted-foreground space-y-2 mb-6 text-left">
          {features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <CheckCircle className="h-3.5 w-3.5 text-primary shrink-0" /> {f}
            </li>
          ))}
        </ul>
        <Button
          className={`w-full rounded-full text-sm ${featured ? "" : ""}`}
          variant={featured ? "default" : "outline"}
          size="sm"
          asChild
        >
          <Link to="/register">Get Started</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

/* ─── main ─── */

const Landing = () => {
  const [pricingType, setPricingType] = useState<PricingToggle>("single");
  const [pricingCurrency, setPricingCurrency] = useState("USD");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const curr =
    currencyOptions.find((c) => c.code === pricingCurrency) ||
    currencyOptions[0];

  return (
    <div className="min-h-screen bg-background">
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="relative flex items-center justify-between px-4 sm:px-6 py-3 max-w-6xl mx-auto">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            <span className="font-heading text-lg">TutorHub</span>
          </div>
          {/* centered links, absolutely positioned so they stay centered regardless of right-side width */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center gap-1">
            {["Services", "Pricing", "About", "Consultation", "FAQ"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(item.toLowerCase())
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item}
                </a>
              ),
            )}
          </div>
          <div className="hidden sm:flex items-center gap-1.5">
            <LanguageSelector />
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild>
              <Link to="/login">Log in</Link>
            </Button>
            <Button size="sm" className="rounded-full" asChild>
              <Link to="/register">Get Started</Link>
            </Button>
          </div>
          <div className="flex sm:hidden items-center gap-1">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="border-t bg-background sm:hidden p-4 space-y-2">
            {["Services", "Pricing", "About", "Consultation", "FAQ"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    document
                      .getElementById(item.toLowerCase())
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  {item}
                </a>
              ),
            )}
            <div className="border-t pt-2 mt-2 space-y-2">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start"
                asChild
              >
                <Link to="/login">Log in</Link>
              </Button>
              <Button size="sm" className="w-full rounded-full" asChild>
                <Link to="/register">Get Started</Link>
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="py-20 sm:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center ">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              variant="secondary"
              className="mb-6 text-xs px-4 py-1.5 rounded-full space-x-3"
            >
              <span className="inline-flex items-center">
                <ReactCountryFlag countryCode="JP" svg />
                <span className="ml-1.5">Japanese</span>
              </span>

              <span className="inline-flex items-center">
                <ReactCountryFlag countryCode="US" svg />
                <span className="ml-1.5">English</span>
              </span>

              <span className="inline-flex items-center">
                <ReactCountryFlag countryCode="BG" svg />
                <span className="ml-1.5">Bulgarian</span>
              </span>
            </Badge>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-heading leading-[1.1] mb-6">
              Start Learning <span className="text-primary">Today</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto mb-8 leading-relaxed">
              Personalized 1-on-1 and group tutoring for children, adults, and
              professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button size="lg" className="rounded-full px-8" asChild>
                <a
                  href="#consultation"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("consultation")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Book a Free Consultation{" "}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-8"
                asChild
              >
                <Link to="/login">I have an account</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-14 flex flex-wrap justify-center gap-6 text-center"
          >
            {[
              { value: "500+", label: "Students" },
              { value: "4.9★", label: "Rating" },
              { value: "8+", label: "Years" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-heading text-primary">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-16 sm:py-20 border-t">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-heading mb-3">
              What We Offer
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto">
              Whether you're 6 or 60, there's a lesson type for you.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="group h-full border-border/50 hover:shadow-lg hover:border-primary/30 transition-all duration-300 hover:-translate-y-1 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <CardContent className="p-6 relative">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                      <s.icon className="h-5 w-5 text-primary" />
                    </div>
                    <p className="font-medium text-sm mb-2">{s.title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {s.desc}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-16 sm:py-20 border-t">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="grid md:grid-cols-2 gap-10 items-center"
          >
            <div className="w-full aspect-square max-w-xs mx-auto rounded-2xl bg-muted/50 border flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-primary/10 mx-auto mb-3 flex items-center justify-center">
                  <span className="text-4xl">👩‍🏫</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Photo placeholder
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-heading mb-4">
                Hi, I'm <span className="text-primary">Toshi</span>
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                8+ years teaching across three continents. TESOL certified, MA
                in Linguistics. I've helped hundreds of students — from young
                children to executives — achieve their goals.
              </p>
              <div className="grid grid-cols-2 gap-2 mb-6">
                {[
                  { icon: MapPin, text: "Based in Tokyo" },
                  { icon: Languages, text: "5 Languages" },
                  { icon: Users, text: "500+ Students" },
                  { icon: Star, text: "4.9★ Rating" },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-2 text-xs text-muted-foreground"
                  >
                    <item.icon className="h-3.5 w-3.5 text-primary shrink-0" />{" "}
                    {item.text}
                  </div>
                ))}
              </div>
              <Button className="rounded-full" size="sm" asChild>
                <a
                  href="#consultation"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById("consultation")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Book a Free Consultation{" "}
                  <ArrowRight className="ml-2 h-3.5 w-3.5" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 sm:py-20 border-t">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="text-2xl sm:text-4xl font-heading text-center mb-10"
          >
            What Students Say
          </motion.h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="border-border/50 h-full">
                  <CardContent className="p-5">
                    <div className="flex gap-0.5 mb-3">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-primary text-primary"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mb-4 italic">
                      "{t.text}"
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-heading text-primary">
                        {t.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-xs font-medium">{t.name}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {t.location}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-16 sm:py-20 border-t">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto px-4 sm:px-6"
        >
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-2 mb-6">
              <h2 className="text-2xl sm:text-4xl font-heading">
                Simple Pricing
              </h2>
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="h-4 w-4 text-muted-foreground hover:text-foreground cursor-help transition-colors" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">
                      Packages save up to 20%. Group classes at 30% off per
                      student.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>

            <div className="flex items-center justify-center gap-3 mb-5">
              <Select
                value={pricingCurrency}
                onValueChange={setPricingCurrency}
              >
                <SelectTrigger className="w-[110px] h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {currencyOptions.map((c) => (
                    <SelectItem key={c.code} value={c.code}>
                      {c.code} ({c.symbol})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="inline-flex rounded-full border p-0.5 bg-muted/50">
              {(["single", "package", "custom"] as PricingToggle[]).map((t) => (
                <button
                  key={t}
                  onClick={() => setPricingType(t)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all capitalize ${pricingType === t ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {t === "single"
                    ? "Single"
                    : t === "package"
                      ? "5-Pack"
                      : "Custom"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
            <PricingCard
              title="Standard"
              description="Adults, children & casual learners"
              icon={Users}
              basePrices={pricingBase.standard}
              features={[
                "Personalized plan",
                "Flexible scheduling",
                "Progress tracking",
              ]}
              currency={curr}
              pricingType={pricingType}
            />
            <PricingCard
              title="Exam Prep"
              description="JLPT, TOEFL, Cambridge & more"
              icon={GraduationCap}
              basePrices={pricingBase.exam}
              features={[
                "Exam strategies",
                "Practice tests",
                "Study materials",
                "Progress reports",
              ]}
              featured
              currency={curr}
              pricingType={pricingType}
            />
            <PricingCard
              title="Professional"
              description="Business, interviews & proofreading"
              icon={Briefcase}
              basePrices={pricingBase.pro}
              features={[
                "Industry vocabulary",
                "Document review",
                "Interview prep",
              ]}
              currency={curr}
              pricingType={pricingType}
            />
          </div>
        </motion.div>
      </section>

      {/* CTA — Booking Widget */}
      <div id="consultation" className="-mt-28 pt-28" />
      <section className="py-14 border-t">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto px-4 sm:px-6"
        >
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-heading font-bold mb-2">
              Book a Free Consultation
            </h2>
            <p className="text-sm text-muted-foreground">
              Pick a time that works for you — no commitment, no payment.
            </p>
          </div>
          <BookingWidget
            title="Free Consultation"
            durationLabel="20 minutes"
            description="Meet your tutor, discuss your goals, and get a personalized learning plan — completely free. No obligation to continue."
            teacherName={teacher.name}
            availability={teacherAvailability}
            showDetailsStep
            showGroupOption={false}
            onConfirm={() => {}}
          />
        </motion.div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-20 border-t">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto px-4 sm:px-6"
        >
          <h2 className="text-2xl sm:text-4xl font-heading text-center mb-10">
            FAQ
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`faq-${i}`}>
                <AccordionTrigger className="text-left text-sm">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              <span className="font-heading text-sm">TutorHub</span>
            </div>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <Link
                to="/privacy"
                className="hover:text-foreground transition-colors"
              >
                Privacy
              </Link>
              <Link
                to="/refunds"
                className="hover:text-foreground transition-colors"
              >
                Refunds
              </Link>
              <a
                href="#faq"
                className="hover:text-foreground transition-colors"
              >
                FAQ
              </a>
            </div>
            <p className="text-xs text-muted-foreground">© 2026 TutorHub</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
