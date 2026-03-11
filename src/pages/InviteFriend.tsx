import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Copy, Gift, Mail, Check, Users } from "lucide-react";

const InviteFriend = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const referralCode = user ? `TUTOR-${user.id.slice(-6).toUpperCase()}` : "TUTOR-XXXXXX";
  const referralLink = `${window.location.origin}/register?ref=${referralCode}`;

  // Mock invited friends
  const [invitedFriends] = useState([
    { name: "Alex K.", status: "joined", discount: "10%" },
    { name: "maria@example.com", status: "pending", discount: "—" },
  ]);

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({ title: "Link copied!", description: "Share it with your friends." });
  };

  const handleEmailInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast({ title: "Invitation sent", description: `We sent an invite to ${email}.` });
    setEmail("");
  };

  return (
    <DashboardLayout>
      <div className="max-w-xl space-y-6">
        <h1 className="text-2xl font-heading">Invite a Friend</h1>

        {/* Reward banner */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Gift className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-medium">Give 10%, Get 10%</p>
              <p className="text-sm text-muted-foreground">
                Your friend gets 10% off their first lesson, and you get 10% off your next one.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Referral link */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading">Your referral link</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex gap-2">
              <Input value={referralLink} readOnly className="text-sm" />
              <Button variant="outline" size="icon" onClick={handleCopy}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Code: <span className="font-mono font-medium">{referralCode}</span>
            </p>
          </CardContent>
        </Card>

        {/* Email invite */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading">Send an invite by email</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleEmailInvite} className="flex gap-2">
              <Input
                type="email"
                placeholder="friend@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Button type="submit">
                <Mail className="h-4 w-4 mr-1" />Send
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Invited list */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-heading flex items-center gap-2">
              <Users className="h-4 w-4" /> Your Invites
            </CardTitle>
            <CardDescription>{invitedFriends.length} friends invited</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {invitedFriends.map((f, i) => (
                <div key={i} className="flex items-center justify-between text-sm">
                  <span>{f.name}</span>
                  <div className="flex items-center gap-2">
                    {f.discount !== "—" && (
                      <span className="text-xs text-muted-foreground">You earned {f.discount}</span>
                    )}
                    <Badge variant={f.status === "joined" ? "default" : "secondary"}>
                      {f.status === "joined" ? "Joined" : "Pending"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default InviteFriend;
