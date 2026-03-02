"use client";

import { useChat } from "@ai-sdk/react";
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, Activity, Search, ShieldAlert, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar } from "@/components/ui/avatar";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkBreaks from "remark-breaks";
import rehypeRaw from "rehype-raw";
import { motion, AnimatePresence } from "framer-motion";

const ACTIONABLE_QUERIES = [
  {
    category: "🔍 Performance Diagnostics",
    queries: [
      "Which entry pages have the worst Core Web Vitals scores?",
      "How does page load speed correlate with session duration?",
      "Which traffic sources bring users who spend the most time on site?",
      "What's the optimal session duration that indicates buying intent?",
      "Are US users interacting with unnecessary GDPR popups?"
    ]
  },
  {
    category: "📊 Conversion Intelligence",
    queries: [
      "Which UTM campaigns generate the highest-value sessions?",
      "How do organic vs paid visitors behave differently?",
      "Which referring domains send traffic that actually converts?",
      "What's the correlation between page views and conversion probability?",
      "How many users are wasting clicks on compliance elements that don't apply to them?"
    ]
  },
  {
    category: "🎯 Element Optimization",
    queries: [
      "Which button texts get clicked most vs least?",
      "What DOM elements are users completely ignoring?",
      "Which form fields cause the highest drop-off rates?",
      "How do different CTA placements perform across device types?",
      "What percentage of user clicks are going to non-conversion elements?"
    ]
  },
  {
    category: "🛣️ User Journey Analysis",
    queries: [
      "What's the typical path from landing page to conversion?",
      "Which exit pages indicate friction points?",
      "How many page views do converting users typically have?",
      "Which content keeps users engaged longest?",
      "Are users getting distracted by regulatory popups instead of engaging with core content?"
    ]
  },
  {
    category: "⚡ Real-Time Alerts",
    queries: [
      "Show me pages with bounce rates above 70% this week",
      "Which campaigns are underperforming compared to last month?",
      "Alert me to any sudden drops in session quality",
      "Identify pages that need immediate optimization attention",
      "Flag any unnecessary friction elements affecting specific geographic regions"
    ]
  }
];

const PHILOSOPHICAL_QUOTES = [
  "The unexamined life is not worth living. — Socrates",
  "He who has a why to live can bear almost any how. — Nietzsche",
  "We are what we repeatedly do. Excellence is not an act, but a habit. — Aristotle",
  "Everything flows, nothing stands still. — Heraclitus",
  "Man is the measure of all things. — Protagoras",
  "He who is not a good servant will not be a good master. — Plato",
  "Happiness depends upon ourselves. — Aristotle",
  "Waste no more time arguing about what a good man should be. Be one. — Marcus Aurelius",
  "Dwell on the beauty of life. Watch the stars. — Marcus Aurelius",
  "Know yourself. — Oracle of Delphi",
  "The only true wisdom is in knowing you know nothing. — Socrates",
  "Quality is not an act, it is a habit. — Aristotle",
  "The secret of change is to focus all of your energy on the new. — Socrates",
  "Small as it is, query the data. — Digital Epictetus"
];

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, error, reload } = useChat({
    onError: (err) => {
      console.error("Chat Error:", err);
    }
  });
  const [quote, setQuote] = useState("PostHog MCP Active — AI");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const randomQuote = PHILOSOPHICAL_QUOTES[Math.floor(Math.random() * PHILOSOPHICAL_QUOTES.length)];
    setQuote(randomQuote);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      const formEvent = new Event("submit", { bubbles: true, cancelable: true });
      e.currentTarget.form?.dispatchEvent(formEvent as unknown as Event);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#0E0E11] text-zinc-100 font-sans selection:bg-indigo-500/30">
      <header className="flex-none p-6 border-b border-white/5 bg-white/[0.02] backdrop-blur-xl z-10 shadow-lg shadow-black/20 text-center flex items-center justify-between">
        <div className="max-w-4xl w-full mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2.5 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 relative overflow-hidden group">
              <div className="absolute inset-0 bg-indigo-500/20 blur-xl group-hover:bg-indigo-400/30 transition-all duration-500" />
              <Activity className="w-6 h-6 text-indigo-400 relative z-10" />
            </div>
            <div className="text-left">
              <h1 className="text-xl font-bold tracking-tight bg-gradient-to-br from-white via-white/80 to-indigo-200/50 bg-clip-text text-transparent">
                CRO Killer Agent by LIN3S
              </h1>
              <p className="text-[11px] uppercase tracking-widest font-semibold text-indigo-400/70 mt-0.5">Real-time Intelligence</p>
            </div>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400 whitespace-nowrap hidden sm:flex">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
            Warehouse Connected
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        <div className="max-w-7xl mx-auto p-4 sm:p-6 flex flex-col xl:flex-row gap-8 w-full items-start">

          {/* Main Chat Area */}
          <div className="flex-1 w-full max-w-4xl mx-auto flex flex-col">
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8"
              >
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 border border-white/5 flex items-center justify-center p-0 shadow-2xl shadow-indigo-500/5 isolate relative overflow-hidden">
                  <div className="absolute inset-0 bg-indigo-500/10 blur-2xl animate-pulse" />
                  <img src="/philosopher-icon.png" alt="Philosopher drawing charts" className="w-20 h-20 object-contain relative z-10 opacity-80" />
                </div>
                <div className="space-y-3 max-w-lg px-4">
                  <h2 className="text-3xl font-semibold tracking-tight text-white/90 leading-tight italic">"{quote.split(' — ')[0]}"</h2>
                  <p className="text-zinc-500 text-[12px] font-bold uppercase tracking-[0.3em]">
                    {quote.split(' — ')[1] || "PostHog MCP Active"}
                  </p>
                </div>

                {/* Mobile/Tablet Grid - Only visible when empty and on smaller screens */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full mt-8 px-4 items-start pb-8 xl:hidden">
                  {ACTIONABLE_QUERIES.map((group, i) => (
                    <div key={i} className="flex flex-col gap-3">
                      <h3 className="text-[13px] font-semibold text-indigo-300 tracking-wide uppercase px-2">{group.category}</h3>
                      <div className="flex flex-col gap-2">
                        {group.queries.map((suggestion, j) => (
                          <button
                            key={j}
                            onClick={() => handleInputChange({ target: { value: suggestion } } as any)}
                            className="p-3 text-left rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-indigo-500/30 transition-all duration-300 group flex items-start gap-3"
                          >
                            <Search className="w-3.5 h-3.5 mt-0.5 text-zinc-500 group-hover:text-indigo-400 transition-colors shrink-0" />
                            <span className="text-xs text-zinc-400 leading-relaxed font-medium group-hover:text-zinc-200">{suggestion}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="space-y-8 pb-32">
                <AnimatePresence>
                  {messages.map(m => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ ease: "easeOut", duration: 0.3 }}
                      className={`flex flex-col sm:flex-row items-start gap-4 sm:gap-6 ${m.role === 'user' ? 'sm:flex-row-reverse' : ''}`}
                    >
                      <Avatar className={`w-10 h-10 border ${m.role === 'user' ? 'border-indigo-500/40 bg-indigo-500/10' : 'border-zinc-700 bg-zinc-900'} shadow-lg shrink-0 hidden sm:flex items-center justify-center`}>
                        {m.role === 'user' ? (
                          <div className="w-full h-full flex items-center justify-center text-indigo-300 font-bold text-sm">Me</div>
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Activity className="w-5 h-5 text-indigo-400" />
                          </div>
                        )}
                      </Avatar>

                      <div className={`flex w-full sm:max-w-[85%] flex-col gap-1.5 ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                        <span className="text-[11px] uppercase tracking-widest font-semibold text-zinc-500 px-1 flex sm:hidden">
                          {m.role === 'user' ? 'You' : 'Agent'}
                        </span>
                        <div className={`w-full sm:w-auto overflow-hidden sm:rounded-3xl shadow-xl ${m.role === 'user'
                          ? 'bg-indigo-600/90 text-white sm:rounded-tr-md p-5 border border-indigo-500/50 backdrop-blur-md'
                          : 'bg-zinc-900/80 border border-white/10 text-zinc-200 sm:rounded-tl-md p-6 lg:p-8 prose prose-invert prose-p:leading-loose prose-p:mb-8 prose-p:last:mb-0 [&>p]:mb-8 [&>ul]:mb-8 [&>ol]:mb-8 prose-h1:text-2xl prose-h1:font-bold prose-h1:text-white prose-h1:mt-8 prose-h1:mb-6 prose-h1:border-b prose-h1:border-white/10 prose-h1:pb-2 prose-h2:text-xl prose-h2:font-bold prose-h2:text-indigo-100 prose-h2:mt-8 prose-h2:mb-5 prose-h3:text-lg prose-h3:font-bold prose-h3:text-indigo-300 prose-h3:mt-8 prose-h3:mb-4 prose-h4:text-base prose-h4:font-semibold prose-h4:text-zinc-300 prose-h4:mt-6 prose-h4:mb-3 prose-pre:bg-[#0A0A0C] prose-pre:border prose-pre:border-white/5 max-w-none backdrop-blur-md prose-a:text-indigo-400 prose-strong:text-white/90 prose-table:w-full prose-table:border-collapse prose-table:my-8 prose-th:bg-zinc-800/50 prose-th:px-4 prose-th:py-3 prose-th:text-left prose-th:text-xs prose-th:uppercase prose-th:tracking-wider prose-th:text-zinc-400 prose-th:border-b prose-th:border-white/10 prose-td:px-4 prose-td:py-3 prose-td:border-b prose-td:border-white/5 prose-td:text-sm prose-blockquote:border-l-indigo-500 prose-blockquote:bg-indigo-500/5 prose-blockquote:px-5 prose-blockquote:py-2 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:text-zinc-200 prose-blockquote:my-8 prose-li:my-2 prose-li:marker:text-indigo-500/70 prose-code:text-indigo-300 prose-code:bg-indigo-500/10 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none'
                          }`}>
                          {m.role === 'user' ? (
                            <div className="whitespace-pre-wrap text-[15px] leading-relaxed">{m.content}</div>
                          ) : (
                            <div className="text-[15px]">
                              {m.content.length > 0 ? (
                                <div className="space-y-6">
                                  <ReactMarkdown
                                    remarkPlugins={[remarkGfm, remarkBreaks]}
                                    rehypePlugins={[rehypeRaw]}
                                    components={{
                                      li: ({ children, ...props }: any) => {
                                        // If the list item starts with our special emoji, we handle it specially
                                        const textContent = String(children?.[0]?.props?.children || children?.[0] || "");
                                        if (textContent.includes("👉")) {
                                          return null; // Hide from the main markdown list
                                        }
                                        return <li {...props}>{children}</li>;
                                      },
                                      p: ({ children, ...props }: any) => {
                                        // Hide the "Related Queries" header from the main markdown
                                        const textContent = String(children);
                                        if (textContent.includes("Related Queries")) {
                                          return null;
                                        }
                                        return <p {...props}>{children}</p>;
                                      }
                                    }}
                                  >
                                    {m.content}
                                  </ReactMarkdown>

                                  {/* Filter and render suggestions as separate buttons */}
                                  {m.content.includes("👉") && (
                                    <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
                                      <div className="flex items-center gap-2 mb-1">
                                        <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                                        <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest">Recommended Follow-ups</span>
                                      </div>
                                      <div className="flex flex-wrap gap-2">
                                        {m.content.split('\n')
                                          .filter(line => line.includes("👉"))
                                          .map((line, idx) => {
                                            const suggestion = line.replace(/.*👉\s*/, "").replace(/\[|\]/g, "").trim();
                                            return (
                                              <button
                                                key={idx}
                                                onClick={() => {
                                                  handleInputChange({ target: { value: suggestion } } as any);
                                                  // Using a small timeout to ensure the state update has propagated before we submit
                                                  setTimeout(() => {
                                                    const fakeEvent = { preventDefault: () => { } } as React.FormEvent;
                                                    handleSubmit(fakeEvent);
                                                  }, 50);
                                                }}
                                                className="px-4 py-2.5 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 hover:border-indigo-500/40 text-[13px] text-indigo-200 font-medium transition-all duration-300 flex items-center gap-2 group text-left"
                                              >
                                                <ArrowRight className="w-3.5 h-3.5 text-indigo-400 group-hover:translate-x-0.5 transition-transform" />
                                                {suggestion}
                                              </button>
                                            );
                                          })
                                        }
                                      </div>
                                    </div>
                                  )}
                                </div>
                              ) : null}

                              {(!m.content || m.content.length === 0) && isLoading && (
                                <div className="flex items-center gap-3 text-indigo-400/80 text-sm font-medium animate-pulse py-2">
                                  <Sparkles className="w-4 h-4" />
                                  <span>Running Analysis...</span>
                                </div>
                              )}

                              {m.toolInvocations && m.toolInvocations.length > 0 && (
                                <div className="mt-6 flex flex-col gap-3">
                                  {m.toolInvocations.map((toolInv: any, i: number) => (
                                    <div key={i} className="p-3.5 rounded-xl bg-black/40 border border-white/5">
                                      <div className="flex justify-between items-center mb-2 flex-wrap gap-2">
                                        <div className="flex items-center gap-2">
                                          <ShieldAlert className="w-4 h-4 text-emerald-500/80" />
                                          <span className="text-xs font-mono text-zinc-400">
                                            {toolInv.toolName}()
                                          </span>
                                        </div>
                                        {toolInv.state === 'result' && (!toolInv.result || !toolInv.result._error) && (
                                          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 rounded border border-emerald-500/20">
                                            <ArrowRight className="w-3 h-3 text-emerald-400" />
                                            <span className="text-[10px] font-medium text-emerald-400 uppercase tracking-wider">Mcp Call Success</span>
                                          </div>
                                        )}
                                        {toolInv.state === 'result' && toolInv.result && toolInv.result._error && (
                                          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-red-500/10 rounded border border-red-500/20">
                                            <ShieldAlert className="w-3 h-3 text-red-400" />
                                            <span className="text-[10px] font-medium text-red-400 uppercase tracking-wider">Mcp Call Failed</span>
                                          </div>
                                        )}
                                        {toolInv.state === 'partial-call' && (
                                          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-indigo-500/10 rounded border border-indigo-500/20">
                                            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                                            <span className="text-[10px] font-medium text-indigo-400 uppercase tracking-wider">Wait</span>
                                          </div>
                                        )}
                                      </div>
                                      <div className="text-[11px] font-mono text-zinc-500/80 mt-2 truncate w-full p-2 bg-black/50 rounded-lg">
                                        {JSON.stringify(toolInv.args).slice(0, 100)}{JSON.stringify(toolInv.args).length > 100 ? '...' : ''}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start sm:items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-2xl w-full sm:w-auto mt-4 shadow-lg backdrop-blur-md"
                  >
                    <ShieldAlert className="w-5 h-5 mt-0.5 sm:mt-0 shrink-0" />
                    <div className="flex-1 text-[14px] font-medium leading-relaxed">
                      Request Failed: {error.message || "An unexpected error occurred."}
                    </div>
                    <Button
                      onClick={(e) => { e.preventDefault(); reload(); }}
                      type="button"
                      variant="ghost"
                      className="h-8 px-3 text-xs font-semibold bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg whitespace-nowrap"
                    >
                      Try Again
                    </Button>
                  </motion.div>
                )}

                <div ref={messagesEndRef} className="h-4" />
              </div>
            )}
          </div>

          {/* Desktop Persistent Sidebar Guide */}
          <div className="hidden xl:flex flex-col w-80 lg:w-[22rem] shrink-0 sticky top-6 max-h-[calc(100vh-12rem)] overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 pr-2 pb-12">
            <div className="flex flex-col gap-6 w-full">
              {ACTIONABLE_QUERIES.map((group, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <h3 className="text-[13px] font-semibold text-indigo-300 tracking-wide uppercase px-2">{group.category}</h3>
                  <div className="flex flex-col gap-2">
                    {group.queries.map((suggestion, j) => (
                      <button
                        key={j}
                        onClick={() => handleInputChange({ target: { value: suggestion } } as any)}
                        className="p-3 text-left rounded-xl bg-white/[0.02] hover:bg-white/[0.05] border border-white/5 hover:border-indigo-500/30 transition-all duration-300 group flex items-start gap-3"
                      >
                        <Search className="w-3.5 h-3.5 mt-0.5 text-zinc-500 group-hover:text-indigo-400 transition-colors shrink-0" />
                        <span className="text-xs text-zinc-400 leading-relaxed font-medium group-hover:text-zinc-200">{suggestion}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="p-4 sm:p-6 bg-gradient-to-t from-[#0E0E11] via-[#0E0E11]/90 to-transparent fixed bottom-0 w-full z-20">
        <div className="max-w-3xl mx-auto relative w-full">
          <form
            onSubmit={handleSubmit}
            className="relative flex items-end gap-3 bg-zinc-900/60 backdrop-blur-xl rounded-3xl p-2 border border-white/10 focus-within:border-indigo-500/50 focus-within:bg-zinc-900/80 transition-all duration-300 shadow-2xl shadow-black/40"
          >
            <Textarea
              value={input}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Start an analysis or ask a question..."
              className="min-h-[56px] max-h-48 w-full resize-none border-0 bg-transparent text-[15px] placeholder:text-zinc-500 focus-visible:ring-0 py-4 px-5 scrollbar-thin rounded-2xl"
              rows={1}
            />
            <Button
              type="submit"
              disabled={isLoading || !input?.trim()}
              size="icon"
              className="h-[56px] w-[56px] rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white shrink-0 shadow-lg shadow-indigo-500/20 transition-all duration-300 disabled:opacity-40 disabled:hover:bg-indigo-600 m-0.5"
            >
              {isLoading ? (
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/80 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              ) : (
                <Send className="w-5 h-5 ml-0.5" />
              )}
            </Button>
          </form>
          <div className="text-center mt-3 flex items-center justify-center gap-3">
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-600">Model Context Protocol</span>
            <span className="w-1 h-1 rounded-full bg-zinc-700" />
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-zinc-600">PostHog DW</span>
            <span className="w-1 h-1 rounded-full bg-zinc-700" />
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-indigo-500/60">by LIN3S</span>
          </div>
        </div>
      </footer>
    </div >
  );
}
