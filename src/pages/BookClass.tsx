import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { BookingWidget } from "@/components/BookingWidget";
import { teacher, teacherAvailability, classTypes, ClassType } from "@/lib/mock-data";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/lib/auth-context";
import { AlertCircle, X, ChevronLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const BookClass = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [showPolicy, setShowPolicy] = useState(true);
  const [selectedType, setSelectedType] = useState<ClassType | null>(null);
  const [purchaseMode, setPurchaseMode] = useState<"single" | "pack" | "custom">("single");
  const [customQty, setCustomQty] = useState(3);
  const [selectedDuration, setSelectedDuration] = useState<30 | 60>(60);

  const getPrice = () => {
    if (!selectedType) return 0;
    const basePrice = selectedDuration === 30 ? selectedType.pricePerClass * 0.6 : selectedType.pricePerClass;
    if (purchaseMode === "single") return basePrice;
    if (purchaseMode === "pack") return selectedType.packPrice ?? basePrice * (selectedType.packSize ?? 5);
    return basePrice * customQty;
  };

  const getQty = () => {
    if (purchaseMode === "single") return 1;
    if (purchaseMode === "pack") return selectedType?.packSize ?? 5;
    return customQty;
  };

  if (!selectedType) {
    return (
      <DashboardLayout>
        <div className="max-w-5xl mx-auto space-y-6">
          <h1 className="text-3xl font-heading font-bold">Book a Class</h1>

          {showPolicy && (
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="flex items-center gap-3 p-4">
                <AlertCircle className="h-5 w-5 text-primary shrink-0" />
                <p className="text-sm text-muted-foreground flex-1">
                  <strong>Cancellation:</strong> 24+ hours = full refund, 12–24 hours = 50%.{" "}
                  <Link to="/refunds" className="text-primary hover:underline">Full policy</Link>
                </p>
                <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" onClick={() => setShowPolicy(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          )}

          <p className="text-muted-foreground">Choose a class type to get started</p>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {classTypes.map((ct) => (
              <Card
                key={ct.id}
                className="cursor-pointer hover:border-primary/50 hover:shadow-md transition-all"
                onClick={() => {
                  setSelectedType(ct);
                  setSelectedDuration(ct.duration === 30 ? 30 : 60);
                }}
              >
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{ct.icon}</span>
                    <div>
                      <p className="font-heading font-bold">{ct.name}</p>
                      <p className="text-xs text-muted-foreground">{ct.duration} min</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">{ct.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-lg">${ct.pricePerClass}</span>
                    {ct.packPrice && ct.packSize && (
                      <Badge variant="secondary" className="text-xs">
                        Pack of {ct.packSize}: ${ct.packPrice}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <Button variant="outline" size="sm" className="rounded-full text-xs h-7 px-3" onClick={() => setSelectedType(null)}>
          <ChevronLeft className="h-3 w-3 mr-1" /> Back to class types
        </Button>

        <h1 className="text-3xl font-heading font-bold">{selectedType.name}</h1>

        {/* Purchase options */}
        <Card>
          <CardContent className="p-5 space-y-4">
            <div>
              <p className="text-sm font-medium mb-2">Duration</p>
              <div className="flex gap-2">
                {[30, 60].map((d) => (
                  <Button
                    key={d}
                    variant={selectedDuration === d ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedDuration(d as 30 | 60)}
                  >
                    {d} min
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium mb-2">Quantity</p>
              <div className="flex gap-2">
                <Button
                  variant={purchaseMode === "single" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setPurchaseMode("single")}
                >
                  Single
                </Button>
                {selectedType.packPrice && (
                  <Button
                    variant={purchaseMode === "pack" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setPurchaseMode("pack")}
                  >
                    Pack of {selectedType.packSize}
                  </Button>
                )}
                <Button
                  variant={purchaseMode === "custom" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setPurchaseMode("custom")}
                >
                  Custom
                </Button>
              </div>
              {purchaseMode === "custom" && (
                <div className="flex items-center gap-2 mt-2">
                  <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setCustomQty(Math.max(2, customQty - 1))}>-</Button>
                  <span className="text-sm font-heading w-8 text-center">{customQty}</span>
                  <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => setCustomQty(customQty + 1)}>+</Button>
                  <span className="text-xs text-muted-foreground">classes</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div>
                <p className="text-sm font-medium">{getQty()} class{getQty() !== 1 ? "es" : ""} × {selectedDuration} min</p>
                <p className="text-xs text-muted-foreground">{selectedType.name}</p>
              </div>
              <p className="text-xl font-heading">${getPrice()}</p>
            </div>
          </CardContent>
        </Card>

        <BookingWidget
          title={selectedType.name}
          durationLabel={`${selectedDuration} minutes`}
          description={selectedType.description}
          teacherName={teacher.name}
          availability={teacherAvailability}
          showDetailsStep={false}
          showGroupOption={selectedType.id === "ct4"}
          onConfirm={(data) => {
            toast({
              title: "Class booked!",
              description: `${selectedType.name} (${getQty()} class${getQty() !== 1 ? "es" : ""}) on ${data.date} at ${data.time}`,
            });
          }}
        />
      </div>
    </DashboardLayout>
  );
};

export default BookClass;
