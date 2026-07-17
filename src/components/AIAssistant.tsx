import { useEffect, useRef, useState } from "react";
import { Bot, Circle, Loader2, SendHorizontal, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content: "Hi! I can answer questions about Vinod’s experience, projects, and AI work. Ask me anything.",
  },
];

const fallbackMessage = "AI Assistant is currently unavailable. Please try again later.";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8010";


const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading, isOpen]);

  const sendMessage = async () => {
    const trimmedInput = input.trim();

    if (!trimmedInput || isLoading) {
      return;
    }

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: trimmedInput,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: trimmedInput }),
      });

      if (!response.ok) {
        throw new Error("Backend request failed");
      }

      const data = await response.json();
      const assistantReply =
        typeof data?.response === "string" && data.response.trim()
          ? data.response.trim()
          : fallbackMessage;

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: assistantReply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 2,
          role: "assistant",
          content: fallbackMessage,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-4 right-4 z-[60] flex items-center gap-3 rounded-full border border-primary/30 bg-background/90 px-4 py-3 text-left shadow-[0_0_35px_hsl(190_100%_50%_/_0.2)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:shadow-[0_0_45px_hsl(190_100%_50%_/_0.3)] sm:bottom-6 sm:right-6"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground">
          <Bot className="h-5 w-5" />
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-semibold text-foreground">AI Assistant</p>
          <p className="text-xs text-muted-foreground">Ask about my work</p>
        </div>
      </button>

      {isOpen && (
        <div className="fixed bottom-20 right-3 z-[70] w-[calc(100%-1.5rem)] max-w-[390px] sm:bottom-24 sm:right-6 sm:w-[380px]">
          <div className="overflow-hidden rounded-2xl border border-primary/20 bg-background/95 shadow-[0_20px_60px_hsl(0_0%_0%_/_0.45)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-border/60 bg-gradient-to-r from-primary/15 via-background to-accent/10 px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold">AI Assistant</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Circle className="h-2.5 w-2.5 fill-emerald-400 text-emerald-400" />
                    Online
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary/70 hover:text-foreground"
                aria-label="Close assistant"
              >
                ✕
              </button>
            </div>

            <div ref={scrollRef} className="max-h-[60vh] space-y-3 overflow-y-auto bg-[radial-gradient(circle_at_top_left,rgba(0,255,255,0.08),transparent_40%)] p-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed shadow-sm ${
                      message.role === "user"
                        ? "bg-gradient-to-r from-primary to-accent text-primary-foreground"
                        : "border border-border/60 bg-card/80 text-foreground"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl border border-border/60 bg-card/80 px-3 py-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                    Thinking...
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-border/60 bg-background/80 p-3">
              <div className="flex items-end gap-2 rounded-2xl border border-border/60 bg-secondary/30 p-2">
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about my projects, skills, or experience"
                  rows={1}
                  className="max-h-28 min-h-10 flex-1 resize-none border-0 bg-transparent px-2 py-1 text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
                <Button
                  type="button"
                  size="icon"
                  onClick={() => void sendMessage()}
                  className="h-10 w-10 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:opacity-90"
                >
                  <SendHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
