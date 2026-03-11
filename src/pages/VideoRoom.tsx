import { DashboardLayout } from "@/components/DashboardLayout";
import { classes } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Video, Monitor, Mic, MicOff, VideoOff, PhoneOff, Send, Paperclip, SmilePlus, X, FileText, Image, File } from "lucide-react";
import { useState, useRef } from "react";

interface ChatMessage {
  id: string;
  sender: "me" | "other";
  text: string;
  timestamp: Date;
  file?: { name: string; type: string; size: string };
}

const SUPPORTED_FORMATS = "PDF, DOCX, TXT, JPG, PNG, GIF (max 10MB)";

const VideoRoom = () => {
  const { user, isTeacher } = useAuth();
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [chatMessage, setChatMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: "1", sender: "other", text: "Hi! Ready for today's lesson?", timestamp: new Date(Date.now() - 60000) },
    { id: "2", sender: "me", text: "Yes! I've prepared the exercises you sent.", timestamp: new Date(Date.now() - 30000) },
  ]);
  const [attachedFile, setAttachedFile] = useState<{ name: string; type: string; size: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const upcoming = classes.filter((c) => c.status === "upcoming");
  const nextClass = isTeacher ? upcoming[0] : upcoming.find((c) => c.studentId === user?.id);

  const sendMessage = () => {
    if (!chatMessage.trim() && !attachedFile) return;
    const msg: ChatMessage = {
      id: `m${Date.now()}`,
      sender: "me",
      text: chatMessage,
      timestamp: new Date(),
      file: attachedFile || undefined,
    };
    setMessages([...messages, msg]);
    setChatMessage("");
    setAttachedFile(null);
    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: "smooth" }), 100);

    // Mock reply
    setTimeout(() => {
      setMessages((prev) => [...prev, {
        id: `m${Date.now() + 1}`,
        sender: "other",
        text: attachedFile ? "Thanks for sharing the file! I'll take a look." : "Got it! Let me explain...",
        timestamp: new Date(),
      }]);
    }, 2000);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeMB = (file.size / (1024 * 1024)).toFixed(1);
    setAttachedFile({ name: file.name, type: file.type, size: `${sizeMB} MB` });
    e.target.value = "";
  };

  const fileIcon = (type: string) => {
    if (type.startsWith("image/")) return <Image className="h-4 w-4" />;
    if (type.includes("pdf") || type.includes("document")) return <FileText className="h-4 w-4" />;
    return <File className="h-4 w-4" />;
  };

  if (inCall) {
    return (
      <DashboardLayout>
        <div className="flex flex-col lg:flex-row gap-4 h-[calc(100vh-8rem)]">
          {/* Video area */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex-1 bg-foreground/5 rounded-xl flex items-center justify-center border min-h-[300px]">
              <div className="text-center text-muted-foreground">
                <Monitor className="h-16 w-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg font-heading">Video Conference</p>
                <p className="text-sm">This is a prototype preview. Real video would appear here.</p>
              </div>
            </div>
            <div className="flex gap-3 justify-center">
              <Button variant={micOn ? "secondary" : "destructive"} size="icon" onClick={() => setMicOn(!micOn)}>
                {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
              </Button>
              <Button variant={camOn ? "secondary" : "destructive"} size="icon" onClick={() => setCamOn(!camOn)}>
                {camOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
              </Button>
              <Button variant="destructive" size="icon" onClick={() => setInCall(false)}>
                <PhoneOff className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Chat panel */}
          <div className="w-full lg:w-80 xl:w-96 flex flex-col border rounded-xl bg-card">
            <div className="p-3 border-b">
              <p className="font-heading text-sm">Lesson Chat</p>
              <p className="text-xs text-muted-foreground">{isTeacher ? nextClass?.studentName : "Your Teacher"}</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3 min-h-[200px] max-h-[50vh] lg:max-h-none">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${msg.sender === "me" ? "bg-primary text-primary-foreground rounded-br-md" : "bg-muted rounded-bl-md"}`}>
                    {msg.file && (
                      <div className={`flex items-center gap-2 p-2 rounded-lg mb-1 ${msg.sender === "me" ? "bg-primary-foreground/10" : "bg-background/50"}`}>
                        {fileIcon(msg.file.type)}
                        <div>
                          <p className="text-xs font-medium truncate max-w-[150px]">{msg.file.name}</p>
                          <p className="text-[10px] opacity-70">{msg.file.size}</p>
                        </div>
                      </div>
                    )}
                    {msg.text && <p>{msg.text}</p>}
                    <p className={`text-[10px] mt-1 ${msg.sender === "me" ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Attached file preview */}
            {attachedFile && (
              <div className="mx-3 mb-1 flex items-center gap-2 p-2 rounded-lg bg-muted text-sm">
                <Paperclip className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="truncate flex-1 text-xs">{attachedFile.name}</span>
                <span className="text-xs text-muted-foreground">{attachedFile.size}</span>
                <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => setAttachedFile(null)}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
            )}

            {/* Input - Discord style */}
            <div className="p-2 border-t">
              <div className="flex items-center gap-1 bg-muted/50 rounded-lg px-2">
                <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileSelect} accept=".pdf,.docx,.doc,.txt,.jpg,.jpeg,.png,.gif" />
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={() => fileInputRef.current?.click()}>
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMessage())}
                  placeholder="Send a message..."
                  className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-sm"
                />
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={sendMessage} disabled={!chatMessage.trim() && !attachedFile}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1 px-2">Supported: {SUPPORTED_FORMATS}. Files are scanned for safety.</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-heading">Video Room</h1>
        {nextClass ? (
          <Card>
            <CardContent className="p-6 text-center space-y-4">
              <Video className="h-12 w-12 mx-auto text-primary" />
              <div>
                <p className="font-heading text-xl">Next: {nextClass.subject}</p>
                <p className="text-muted-foreground">{isTeacher ? `with ${nextClass.studentName}` : ""} · {nextClass.date} at {nextClass.time}</p>
              </div>
              <Button size="lg" onClick={() => setInCall(true)}>Join Session</Button>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-muted-foreground">No upcoming sessions to join.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default VideoRoom;
