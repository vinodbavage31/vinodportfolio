import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Bot, LoaderCircle, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";

type Message = { id: string; role: "user" | "assistant"; content: string };

const welcomeMessage: Message = {
  id: "welcome",
  role: "assistant",
  content: "Hi, I’m Vinod’s portfolio assistant. Ask me about his work, skills, projects or VinTech Solutions.",
};

const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastSentAt = useRef(0);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isLoading, isOpen]);

  const sendMessage = async () => {
    const content = input.trim();
    if (!content || isLoading || content.length > 1000) return;
    if (Date.now() - lastSentAt.current < 1200) return;

    lastSentAt.current = Date.now();
    setError("");
    setInput("");
    setIsLoading(true);
    const nextMessages: Message[] = [...messages, { id: crypto.randomUUID(), role: "user", content }];
    setMessages(nextMessages);

    try {
      const { data, error: invokeError } = await supabase.functions.invoke("portfolio-assistant", {
        body: { messages: nextMessages.slice(-9).map(({ role, content: text }) => ({ role, content: text })) },
      });
      if (invokeError) throw invokeError;
      const answer = typeof data?.reply === "string" ? data.reply.trim() : "";
      if (!answer) throw new Error("No answer was returned.");
      setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", content: answer }]);
    } catch {
      setError("The assistant couldn’t reply just now. Please try again in a moment.");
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
        onClick={() => setIsOpen((open) => !open)}
        className="assistant-launcher"
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={isOpen}
        aria-controls="portfolio-assistant-panel"
      >
        {isOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Bot className="h-5 w-5" aria-hidden="true" />}
        <span className="hidden sm:inline">Ask about my work</span>
      </button>

      {isOpen && (
        <section id="portfolio-assistant-panel" className="assistant-panel" aria-label="Portfolio assistant">
          <header className="assistant-header">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Sparkles className="h-[18px] w-[18px]" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold">Portfolio assistant</h2>
              <p className="text-xs text-muted-foreground">Grounded in public portfolio details</p>
            </div>
            <button type="button" className="icon-link h-9 w-9" onClick={() => setIsOpen(false)} aria-label="Close assistant">
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          <div ref={scrollRef} className="assistant-messages" aria-live="polite" aria-relevant="additions text">
            {messages.map((message) => (
              <div key={message.id} className={`assistant-bubble ${message.role === "user" ? "assistant-bubble-user" : "assistant-bubble-answer"}`}>
                {message.role === "assistant" ? (
                  <div className="assistant-markdown"><ReactMarkdown>{message.content}</ReactMarkdown></div>
                ) : message.content}
              </div>
            ))}
            {isLoading && <div className="assistant-loading"><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Thinking…</div>}
            {error && <p role="alert" className="text-xs text-destructive">{error}</p>}
          </div>

          <form onSubmit={(event) => { event.preventDefault(); void sendMessage(); }} className="assistant-form">
            <label htmlFor="assistant-question" className="sr-only">Ask a question about Vinod’s portfolio</label>
            <textarea
              id="assistant-question"
              value={input}
              maxLength={1000}
              rows={1}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about a project or skill…"
              className="assistant-input"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" className="h-10 w-10 shrink-0 rounded-full" disabled={isLoading || !input.trim()} aria-label="Send question">
              <Send className="h-4 w-4" aria-hidden="true" />
            </Button>
          </form>
        </section>
      )}
    </>
  );
};

export default AIAssistant;