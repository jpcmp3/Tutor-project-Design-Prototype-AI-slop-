import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Home } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(email, password)) {
      navigate("/dashboard");
    } else {
      toast({ title: "Login failed", description: "Try elena@tutoring.com or alex@email.com", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <Card className="w-full max-w-md animate-fade-in">
        <CardHeader className="text-center">
          <Link to="/" className="inline-flex items-center justify-center gap-2 mb-4">
            <BookOpen className="h-7 w-7 text-primary" />
            <span className="font-heading text-xl">TutorHub</span>
          </Link>
          <CardTitle className="font-heading text-2xl">Welcome back</CardTitle>
          <CardDescription>Sign in to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="elena@tutoring.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Any password works" required />
            </div>
            <Button type="submit" className="w-full">Sign In</Button>
            <button
              type="button"
              onClick={() => toast({ title: "Password reset", description: "If this were connected to a backend, a reset link would be sent to your email." })}
              className="w-full text-sm text-primary hover:underline mt-1"
            >
              Forgot your password?
            </button>
          </form>
          <p className="text-sm text-muted-foreground text-center mt-4">
            Don't have an account? <Link to="/register" className="text-primary hover:underline">Sign up</Link>
          </p>
          <Button variant="outline" size="sm" className="w-full mt-3" asChild>
            <Link to="/"><Home className="h-4 w-4 mr-2" /> Back to Home</Link>
          </Button>
          <div className="mt-4 p-3 rounded-md bg-muted text-xs text-muted-foreground">
            <strong>Demo accounts:</strong><br />
            Teacher: elena@tutoring.com<br />
            Student: alex@email.com, maya@email.com
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
