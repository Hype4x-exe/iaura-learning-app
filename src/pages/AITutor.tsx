import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Brain, Send, MessageSquare, Loader2, Sparkles, BookOpen, Target } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type TutorMode = "socratic" | "stepbystep" | "examcoach";

const AITutor = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<TutorMode>("socratic");
  const [loading, setLoading] = useState(false);

  const modes = [
    { 
      id: "socratic", 
      label: "Socratic", 
      description: "Guided questions",
      icon: Sparkles
    },
    { 
      id: "stepbystep", 
      label: "Step-by-Step", 
      description: "Detailed explanations",
      icon: BookOpen
    },
    { 
      id: "examcoach", 
      label: "Exam Coach", 
      description: "Quick drills",
      icon: Target
    },
  ];

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = { role: "user", content: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("ai-tutor", {
        body: { messages: newMessages, mode },
      });

      if (error) throw error;

      const assistantMessage: Message = {
        role: "assistant",
        content: data.reply,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error: any) {
      console.error("Error:", error);
      const errorMessage: Message = {
        role: "assistant",
        content: error.message || "Sorry, I encountered an error. Please try again.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 pb-24">
      <header className="pt-8 pb-6 text-center fade-in-up">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center">
          <Brain className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold mb-2 text-foreground">AI Tutor</h1>
        <p className="text-muted-foreground text-sm">
          Ask me anything about your studies
        </p>
      </header>

      <div className="max-w-2xl mx-auto space-y-4">
        {/* Mode Selection Cards */}
        <div className="grid grid-cols-3 gap-3 fade-in-up">
          {modes.map((m) => {
            const Icon = m.icon;
            return (
              <Card
                key={m.id}
                onClick={() => setMode(m.id as TutorMode)}
                className={cn(
                  "glass cursor-pointer flex flex-col items-center p-4 transition-all duration-300 border-border hover:shadow-md",
                  mode === m.id && "bg-primary text-primary-foreground shadow-md border-primary"
                )}
              >
                <Icon className="w-5 h-5 mb-2" />
                <span className="text-xs font-semibold mb-1 text-center">{m.label}</span>
                <span className="text-[10px] opacity-80 text-center">{m.description}</span>
              </Card>
            );
          })}
        </div>

        {/* Chat Interface */}
        <Card className="glass overflow-hidden shadow-md fade-in-up border-border" style={{ animationDelay: '0.1s' }}>
          <ScrollArea className="h-[450px] p-5">
            {messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <MessageSquare className="w-16 h-16 text-muted-foreground/30" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">
                    Start a conversation
                  </p>
                  <p className="text-xs text-muted-foreground max-w-[280px]">
                    Ask questions, get explanations, or practice with your AI tutor
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "flex animate-in fade-in-50 slide-in-from-bottom-2",
                      msg.role === "user" ? "justify-end" : "justify-start"
                    )}
                    style={{ animationDelay: `${idx * 0.05}s` }}
                  >
                    <div
                      className={cn(
                        "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                        msg.role === "user"
                          ? "bg-primary text-primary-foreground"
                          : "glass border-border"
                      )}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start animate-in fade-in-50">
                    <div className="glass rounded-2xl px-4 py-3 border-border">
                      <div className="flex gap-1.5">
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                        <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </ScrollArea>

          {/* Input Area */}
          <div className="p-4 border-t border-border bg-card/50">
            <div className="flex gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder="Ask a question..."
                className="glass border-border rounded-2xl px-4 py-6 text-sm focus:ring-2 focus:ring-primary"
                disabled={loading}
              />
              <Button
                onClick={handleSend}
                disabled={loading || !input.trim()}
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-2xl px-6 min-w-[56px] shadow-md"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AITutor;
