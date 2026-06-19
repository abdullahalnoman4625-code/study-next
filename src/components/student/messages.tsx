"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Send, Search, Phone, Video, MoreVertical } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";

export function StudentMessages() {
  const [messages, setMessages] = React.useState<any[]>([]);
  const [input, setInput] = React.useState("");
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    // Demo conversation
    setMessages([
      {
        id: "1",
        sender: "consultant",
        name: "Sarah Khan",
        content: "Hi! Welcome to Study Next Malaysia. I'll be your counselor for your Malaysian university applications. How can I help you today?",
        time: "10:30 AM",
      },
      {
        id: "2",
        sender: "student",
        name: "You",
        content: "Hi Sarah! I'm interested in applying for a Master's in Computer Science at University of Malaya. What are the requirements?",
        time: "10:32 AM",
      },
      {
        id: "3",
        sender: "consultant",
        name: "Sarah Khan",
        content: "Great choice! For UM's MCS program, you'll need: Bachelor's degree with CGPA 3.0+, IELTS 6.0+, SOP, 2 recommendation letters, and your transcripts. Let me send you the detailed checklist.",
        time: "10:35 AM",
      },
      {
        id: "4",
        sender: "consultant",
        name: "Sarah Khan",
        content: "Also, the next intake is September 2026. We have plenty of time to prepare a strong application. Shall we schedule a video call this week?",
        time: "10:36 AM",
      },
    ]);
  }, []);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const onSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: "student",
        name: "You",
        content: input,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setInput("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Messages</h1>
        <p className="text-sm text-muted-foreground">Chat with your assigned counselor</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-4 h-[calc(100vh-280px)] min-h-[500px]">
        {/* Conversations list */}
        <Card className="lg:col-span-4 p-4 flex flex-col">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search conversations..." className="pl-10 h-9" />
          </div>
          <ScrollArea className="flex-1">
            <div className="space-y-1">
              {[
                { name: "Sarah Khan", role: "Your Counselor", last: "Also, the next intake is...", time: "10:36", unread: 0, active: true },
                { name: "Support Team", role: "Study Next", last: "Welcome to Study Next...", time: "Yesterday", unread: 2, active: false },
                { name: "Visa Department", role: "Visa Specialist", last: "Your visa application...", time: "2 days", unread: 0, active: false },
              ].map((conv, i) => (
                <button
                  key={i}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-lg text-left transition-colors ${
                    conv.active ? "bg-brand/10" : "hover:bg-muted"
                  }`}
                >
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-gradient-brand text-white text-xs">
                      {conv.name.split(" ").map((n) => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm truncate">{conv.name}</span>
                      <span className="text-[10px] text-muted-foreground flex-shrink-0">{conv.time}</span>
                    </div>
                    <div className="text-xs text-muted-foreground truncate">{conv.last}</div>
                  </div>
                  {conv.unread > 0 && (
                    <span className="h-5 w-5 rounded-full bg-brand text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                      {conv.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>
        </Card>

        {/* Chat area */}
        <Card className="lg:col-span-8 flex flex-col overflow-hidden">
          {/* Chat header */}
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-gradient-brand text-white text-xs">SK</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold text-sm">Sarah Khan</div>
                <div className="text-xs text-green-600 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  Online • Senior Counselor
                </div>
              </div>
            </div>
            <div className="flex gap-1">
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <Phone className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <Video className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-premium bg-mesh-premium">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.sender === "student" ? "justify-end" : "justify-start"}`}
              >
                <div className={`flex items-end gap-2 max-w-[75%] ${msg.sender === "student" ? "flex-row-reverse" : ""}`}>
                  {msg.sender === "consultant" && (
                    <Avatar className="h-7 w-7 flex-shrink-0">
                      <AvatarFallback className="bg-gradient-brand text-white text-[10px]">SK</AvatarFallback>
                    </Avatar>
                  )}
                  <div>
                    <div
                      className={`px-4 py-2.5 rounded-2xl ${
                        msg.sender === "student"
                          ? "bg-gradient-brand text-white rounded-br-sm"
                          : "bg-white border border-border rounded-bl-sm"
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                    </div>
                    <div className={`text-[10px] text-muted-foreground mt-1 ${msg.sender === "student" ? "text-right" : ""}`}>
                      {msg.time}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onSend();
                }}
                placeholder="Type your message..."
                className="h-11"
              />
              <Button
                onClick={onSend}
                className="bg-gradient-brand hover:shadow-brand-glow text-white h-11 w-11 p-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
