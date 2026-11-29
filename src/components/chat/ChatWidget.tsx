import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  RotateCcw,
  FileText,
  AlertCircle,
  ExternalLink,
  ChevronDown,
} from 'lucide-react';
import { useChatStore, STARTER_QUESTIONS } from '../../stores/useChatStore';
import { sendChatMessage } from '../../services/chatService';
import { playSound } from '../../lib/utils';
import { MOTION_EASINGS } from '../../lib/motion';

/**
 * Formats assistant text by parsing bold tokens, code spans, and bullet lists cleanly
 * without showing raw markdown asterisks or hyphens.
 */
function renderFormattedMessage(content: string): React.ReactNode {
  const lines = content.split('\n');
  const renderedBlocks: React.ReactNode[] = [];
  let currentListItems: React.ReactNode[] = [];

  const parseInline = (text: string) => {
    // Split by bold (**...**) and inline code (`...`)
    const tokens = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return tokens.map((token, i) => {
      if (token.startsWith('**') && token.endsWith('**')) {
        return (
          <strong key={i} className="text-white font-semibold">
            {token.slice(2, -2)}
          </strong>
        );
      }
      if (token.startsWith('`') && token.endsWith('`')) {
        return (
          <code
            key={i}
            className="font-mono text-accent-lime bg-white/10 px-1.5 py-0.5 rounded text-xs mx-0.5"
          >
            {token.slice(1, -1)}
          </code>
        );
      }
      return token;
    });
  };

  const flushList = (key: string) => {
    if (currentListItems.length > 0) {
      renderedBlocks.push(
        <ul key={key} className="space-y-1.5 my-2 pl-0.5">
          {currentListItems}
        </ul>
      );
      currentListItems = [];
    }
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList(`flush-${idx}`);
      return;
    }

    // Match bullet items starting with - or *
    const bulletMatch = trimmed.match(/^[-*]\s+(.*)$/);
    if (bulletMatch) {
      const itemContent = bulletMatch[1];
      currentListItems.push(
        <li key={`li-${idx}`} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-200">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-lime shrink-0 mt-2" />
          <span className="flex-1 leading-relaxed">{parseInline(itemContent)}</span>
        </li>
      );
    } else {
      flushList(`flush-${idx}`);
      renderedBlocks.push(
        <p key={`p-${idx}`} className="my-1 text-xs sm:text-sm text-gray-200 leading-relaxed">
          {parseInline(trimmed)}
        </p>
      );
    }
  });

  flushList('flush-final');
  return renderedBlocks;
}

export const ChatWidget: React.FC = () => {
  const {
    isOpen,
    messages,
    isLoading,
    error,
    openChat,
    closeChat,
    addMessage,
    setLoading,
    setError,
    clearChat,
  } = useChatStore();

  const [input, setInput] = useState('');
  const [showStarters, setShowStarters] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // 1. Auto-open if ?chat=open is in URL (for direct link from PDF resume)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('chat') === 'open') {
        openChat();
      }
    }
  }, [openChat]);

  // 2. Auto-scroll to bottom on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, isOpen]);

  // 3. Focus input when drawer opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isLoading) return;

    if (query.length > 500) {
      setError('Message exceeds the 500 character limit.');
      return;
    }

    playSound('click');
    setInput('');
    setError(null);

    // Append user message
    addMessage({
      role: 'user',
      content: query,
    });

    setLoading(true);

    try {
      // Build conversation payload (last 6 messages including new one)
      const currentHistory = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));
      currentHistory.push({ role: 'user', content: query });

      const reply = await sendChatMessage(currentHistory);
      playSound('success');

      addMessage({
        role: 'assistant',
        content: reply,
      });
    } catch (err: any) {
      console.error('Chat error:', err);
      setError(
        err?.message ||
          'Failed to retrieve answer. Please try again or check the configured GEMINI_API_KEY.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Trigger Button (Bottom-Right) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: MOTION_EASINGS.easeOutExpo }}
            className="fixed bottom-6 right-6 z-50 pointer-events-auto"
          >
            <button
              onClick={() => {
                playSound('switch');
                openChat();
              }}
              data-cursor="CHAT"
              aria-label="Open Resume AI Chat"
              className="group relative flex items-center gap-3 px-4 py-3 rounded-full bg-[#0E1016]/90 hover:bg-[#151821] border border-white/15 hover:border-accent-lime/50 shadow-[0_10px_35px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-300 cursor-pointer"
            >
              {/* Soft Ambient Glow */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-accent-lime/20 via-sky-500/20 to-purple-500/20 blur-md opacity-40 group-hover:opacity-80 transition duration-300 pointer-events-none" />

              {/* Status Indicator */}
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-lime opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-lime" />
              </span>

              {/* Icon & Label */}
              <div className="relative flex items-center gap-2">
                <Sparkles size={16} className="text-accent-lime group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-mono text-xs font-bold text-white tracking-wide">
                  Chat with My Resume
                </span>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Drawer / Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.96 }}
            transition={{ duration: 0.35, ease: MOTION_EASINGS.easeOutExpo }}
            className="fixed bottom-4 sm:bottom-6 right-3 sm:right-6 z-50 w-[94vw] sm:w-[440px] md:w-[480px] h-[640px] max-h-[86vh] flex flex-col rounded-3xl bg-[#0E1016]/95 border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.9)] backdrop-blur-2xl overflow-hidden font-sans select-none"
          >
            {/* Top Header Bar */}
            <div className="p-4 sm:p-4.5 border-b border-white/10 bg-white/[0.02] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-xl bg-accent-lime/10 border border-accent-lime/30 flex items-center justify-center text-accent-lime">
                  <Sparkles size={18} />
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-accent-lime" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-display font-bold text-white tracking-tight">
                      Abhishek's Resume AI
                    </h3>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono font-bold bg-accent-lime/15 text-accent-lime border border-accent-lime/30">
                      GEMINI 2.5
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-gray-400">
                    Strict Resume Context · Zero Hallucinations
                  </p>
                </div>
              </div>

              {/* Action Controls */}
              <div className="flex items-center gap-1">
                {/* View Full PDF Link */}
                <a
                  href="/Abhishek_Pandey_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="View PDF Resume"
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <FileText size={16} />
                </a>

                {/* Reset Chat */}
                <button
                  onClick={() => {
                    playSound('click');
                    clearChat();
                  }}
                  title="Restart Conversation"
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw size={15} />
                </button>

                {/* Close Drawer */}
                <button
                  onClick={() => {
                    playSound('switch');
                    closeChat();
                  }}
                  title="Close Assistant"
                  className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-1"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 select-text">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5 text-accent-lime font-mono text-xs">
                        ⚡
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-sm font-sans ${
                        isUser
                          ? 'bg-accent-lime text-black font-medium rounded-tr-none'
                          : 'bg-[#151821] text-gray-200 border border-white/10 rounded-tl-none'
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <div>{renderFormattedMessage(msg.content)}</div>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Typing / Loading Wave */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3 items-center"
                >
                  <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-accent-lime font-mono text-xs">
                    ⚡
                  </div>
                  <div className="px-4 py-3 rounded-2xl rounded-tl-none bg-[#151821] border border-white/10 text-xs font-mono text-gray-400 flex items-center gap-2">
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-lime animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-lime animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-lime animate-bounce" />
                    </span>
                    <span>Querying verified resume context...</span>
                  </div>
                </motion.div>
              )}

              {/* Error Banner */}
              {error && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-start gap-2.5">
                  <AlertCircle size={15} className="shrink-0 mt-0.5 text-red-400" />
                  <div className="flex-1">
                    <span className="font-semibold block mb-0.5">Notice:</span>
                    <span>{error}</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Starter Question Chips */}
            <div className="px-4 pt-1 pb-2 border-t border-white/5 bg-white/[0.01]">
              <div className="flex items-center justify-between mb-1.5 text-[10px] font-mono text-gray-400">
                <span className="flex items-center gap-1 font-semibold">
                  <MessageSquare size={11} className="text-accent-lime" />
                  RECRUITER STARTER QUERIES
                </span>
                <button
                  onClick={() => setShowStarters(!showStarters)}
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-0.5"
                >
                  <span>{showStarters ? 'Hide' : 'Show'}</span>
                  <ChevronDown
                    size={11}
                    className={`transition-transform ${showStarters ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              {showStarters && (
                <div className="flex flex-wrap gap-1.5 mb-1 max-h-24 overflow-y-auto">
                  {STARTER_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      disabled={isLoading}
                      onClick={() => handleSend(q)}
                      className="px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] active:bg-accent-lime active:text-black border border-white/10 hover:border-accent-lime/40 text-[11px] font-mono text-gray-300 hover:text-white transition-all text-left disabled:opacity-50 cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input Form Bar */}
            <div className="p-3.5 sm:p-4 bg-[#0E1016] border-t border-white/10">
              <div className="relative flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  maxLength={500}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about Abhishek's projects, tech stack, DSA..."
                  disabled={isLoading}
                  className="w-full pl-3.5 pr-14 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-white font-sans text-xs sm:text-sm placeholder:text-gray-500 focus:outline-none focus:border-accent-lime/60 transition-colors disabled:opacity-60"
                />

                {/* Character Count */}
                {input.length > 350 && (
                  <span
                    className={`absolute right-12 text-[10px] font-mono ${
                      input.length >= 480 ? 'text-red-400 font-bold' : 'text-gray-500'
                    }`}
                  >
                    {input.length}/500
                  </span>
                )}

                {/* Send Button */}
                <button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isLoading}
                  aria-label="Send query"
                  className="p-2 rounded-xl bg-accent-lime text-black hover:opacity-90 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer shadow-md"
                >
                  <Send size={15} />
                </button>
              </div>

              {/* Guardrail Disclaimer */}
              <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 mt-2 px-1">
                <span>Refuses out-of-context queries</span>
                <a
                  href="/Abhishek_Pandey_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent-lime flex items-center gap-1 transition-colors"
                >
                  <span>Download PDF</span>
                  <ExternalLink size={10} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
