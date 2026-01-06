
import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { ChatIcon, SendIcon, XIcon, BotIcon } from './Icons';
import { sendMessageToN8N } from '../services/n8nService';
import { Message } from '../types';

// Custom Markdown components for beautiful rendering
const MarkdownContent: React.FC<{ content: string; isUser: boolean }> = ({ content, isUser }) => {
  // Convert literal \n to actual newlines for proper markdown parsing
  const processedContent = content
    .replace(/\\n/g, '\n')
    .replace(/\*\*/g, '**'); // Ensure bold markers are correct
  
  return (
    <ReactMarkdown
      components={{
        // Headings
        h1: ({ children }) => (
          <h1 className={`text-lg font-bold mb-3 pb-1 border-b ${isUser ? 'text-white border-white/30' : 'text-slate-800 border-slate-200'}`}>{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className={`text-base font-bold mb-2 ${isUser ? 'text-white' : 'text-slate-800'}`}>{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className={`text-sm font-bold mb-1.5 ${isUser ? 'text-white' : 'text-slate-700'}`}>{children}</h3>
        ),
        // Paragraphs
        p: ({ children }) => (
          <p className="mb-2.5 last:mb-0 leading-relaxed">{children}</p>
        ),
        // Bold & Italic
        strong: ({ children }) => (
          <strong className={`font-bold ${isUser ? 'text-white' : 'text-emerald-700'}`}>{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic">{children}</em>
        ),
        // Lists - Improved styling
        ul: ({ children }) => (
          <ul className={`mb-3 space-y-1.5 ml-4 list-disc ${isUser ? 'marker:text-white/70' : 'marker:text-emerald-500'}`}>{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className={`mb-3 space-y-2 ml-4 list-decimal ${isUser ? 'marker:text-white/70' : 'marker:text-emerald-600 marker:font-bold'}`}>{children}</ol>
        ),
        li: ({ children }) => (
          <li className="leading-relaxed pl-1">
            {children}
          </li>
        ),
        // Code
        code: ({ className, children }) => {
          const isInline = !className;
          if (isInline) {
            return (
              <code className={`px-1.5 py-0.5 rounded text-xs font-mono ${
                isUser 
                  ? 'bg-white/20 text-white' 
                  : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
              }`}>
                {children}
              </code>
            );
          }
          return (
            <code className="block bg-slate-800 text-emerald-300 p-3 rounded-lg text-xs font-mono overflow-x-auto my-2">
              {children}
            </code>
          );
        },
        pre: ({ children }) => (
          <pre className="my-2 rounded-lg overflow-hidden">{children}</pre>
        ),
        // Blockquote
        blockquote: ({ children }) => (
          <blockquote className={`border-l-4 pl-3 my-3 py-1 ${
            isUser 
              ? 'border-white/50 bg-white/10 text-white/90' 
              : 'border-emerald-400 bg-emerald-50/50 text-slate-600'
          } rounded-r-lg`}>
            {children}
          </blockquote>
        ),
        // Links
        a: ({ href, children }) => (
          <a 
            href={href} 
            target="_blank" 
            rel="noopener noreferrer"
            className={`underline decoration-1 underline-offset-2 hover:no-underline transition-colors ${
              isUser ? 'text-white' : 'text-emerald-600 hover:text-emerald-700'
            }`}
          >
            {children}
          </a>
        ),
        // Horizontal rule
        hr: () => (
          <hr className={`my-4 border-t ${
            isUser ? 'border-white/30' : 'border-slate-200'
          }`} />
        ),
      }}
    >
      {processedContent}
    </ReactMarkdown>
  );
};

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Welcome to Wastewater Management Authority! I am Quality Brain AI. How can I assist you with your water quality inquiries today?',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    // Reset textarea height to default
    if (textareaRef.current) {
      textareaRef.current.style.height = '44px';
    }

    // Send message to N8N workflow
    const aiResponseText = await sendMessageToN8N(inputValue);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponseText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Chat Window */}
      <div 
        className={`mb-3 sm:mb-4 w-[calc(100vw-2rem)] sm:w-[400px] md:w-[420px] h-[calc(100vh-120px)] sm:h-[600px] md:h-[650px] max-h-[700px] bg-white rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ease-in-out transform origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-10 pointer-events-none'
        }`}
        style={{ 
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(0, 0, 0, 0.05)',
          maxWidth: 'calc(100vw - 2rem)'
        }}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-[#10b981] via-[#059669] to-[#047857] p-4 sm:p-5 flex items-center justify-between shadow-lg relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/5 rounded-full blur-xl" />
          
          <div className="flex items-center gap-3 relative z-10">
            <div className="bg-white/20 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl backdrop-blur-sm shadow-inner">
              <BotIcon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-base sm:text-lg leading-tight drop-shadow-sm">Quality Brain AI</h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse shadow-sm shadow-green-400" />
                <span className="text-emerald-100 text-[10px] sm:text-xs font-medium uppercase tracking-wider">Online</span>
              </div>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-2 sm:p-2.5 hover:bg-white/20 rounded-xl transition-all text-white relative z-10 hover:scale-105 active:scale-95"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 sm:p-4 md:p-5 bg-gradient-to-b from-slate-50 to-white space-y-3 sm:space-y-4">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
            >
              <div 
                className={`max-w-[85%] sm:max-w-[80%] px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-br from-[#10b981] to-[#059669] text-white rounded-br-md shadow-lg shadow-emerald-200/50' 
                    : 'bg-white text-slate-700 rounded-bl-md shadow-md border border-slate-100/80'
                }`}
                style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}
              >
                <MarkdownContent content={msg.content} isUser={msg.role === 'user'} />
                <div className={`text-[10px] mt-1.5 ${msg.role === 'user' ? 'text-right text-white/70' : 'text-left text-slate-400'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white text-slate-400 px-4 py-3 rounded-2xl rounded-bl-md border border-slate-100 shadow-md flex gap-1.5 items-center">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 sm:p-4 bg-white border-t border-slate-100 shadow-inner">
          <form onSubmit={handleSendMessage} className="flex gap-2 sm:gap-3 items-end bg-slate-50 rounded-2xl p-2 border border-slate-200 focus-within:border-emerald-300 focus-within:ring-2 focus-within:ring-emerald-100 transition-all">
            <textarea 
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => {
                const value = e.target.value;
                if (value.length <= 500) {
                  setInputValue(value);
                  // Auto-resize textarea
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="Type your message..."
              rows={1}
              maxLength={500}
              className="flex-1 px-3 py-2.5 bg-transparent focus:outline-none text-sm sm:text-base resize-none overflow-y-auto placeholder:text-slate-400"
              style={{ height: '44px', maxHeight: '120px' }}
            />
            <button 
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shrink-0 ${
                inputValue.trim() && !isLoading 
                  ? 'bg-gradient-to-br from-[#10b981] to-[#059669] text-white shadow-lg shadow-emerald-300/50 hover:shadow-xl hover:shadow-emerald-300/60 hover:scale-105 active:scale-95' 
                  : 'bg-slate-200 text-slate-400'
              }`}
            >
              <SendIcon className="w-5 h-5" />
            </button>
          </form>
          
          {/* Character Counter & Info */}
          <div className="flex items-center justify-between mt-2 px-1">
            <p className="text-[10px] text-slate-400 hidden sm:block">Press Enter to send, Shift + Enter for new line</p>
            <div className="flex items-center gap-2 ml-auto">
              {/* Progress bar */}
              <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden hidden sm:block">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    inputValue.length === 0 
                      ? 'bg-slate-300' 
                      : inputValue.length <= 300 
                        ? 'bg-emerald-400' 
                        : inputValue.length <= 400 
                          ? 'bg-amber-400' 
                          : 'bg-red-400'
                  }`}
                  style={{ width: `${(inputValue.length / 500) * 100}%` }}
                />
              </div>
              {/* Counter text */}
              <span className={`text-[11px] font-medium tabular-nums transition-colors duration-200 ${
                inputValue.length === 0 
                  ? 'text-slate-400' 
                  : inputValue.length <= 300 
                    ? 'text-emerald-500' 
                    : inputValue.length <= 400 
                      ? 'text-amber-500' 
                      : inputValue.length < 500 
                        ? 'text-red-500' 
                        : 'text-red-600 font-semibold'
              }`}>
                {inputValue.length}/500
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-300 transform active:scale-90 ${
          isOpen 
            ? 'bg-slate-800 text-white rotate-90 shadow-xl' 
            : 'bg-gradient-to-br from-[#10b981] to-[#059669] text-white animate-custom-pulse shadow-2xl shadow-emerald-300/50 hover:shadow-emerald-400/60 hover:scale-105'
        }`}
        style={{ 
          boxShadow: isOpen ? undefined : '0 20px 40px -10px rgba(16, 185, 129, 0.5)'
        }}
      >
        {isOpen ? <XIcon className="w-7 h-7 sm:w-8 sm:h-8" /> : <ChatIcon className="w-7 h-7 sm:w-8 sm:h-8" />}
      </button>
    </div>
  );
};

export default ChatWidget;
