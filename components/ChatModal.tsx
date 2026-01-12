import React, { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { SendIcon, XIcon, BotIcon } from './Icons';
import { sendMessageToDeviceChat } from '../services/deviceChatService';
import { Message } from '../types';

// Cache to store chat history per device (persists until page refresh)
const deviceChatHistoryCache: Record<string, Message[]> = {};

// Custom Markdown components for beautiful rendering
const MarkdownContent: React.FC<{ content: string; isUser: boolean }> = ({ content, isUser }) => {
  const processedContent = content
    .replace(/\\n/g, '\n')
    .replace(/\*\*/g, '**');
  
  return (
    <ReactMarkdown
      components={{
        h1: ({ children }) => (
          <h1 className={`text-lg font-bold mb-3 pb-1 border-b ${isUser ? 'text-white border-white/30' : 'text-slate-800 border-slate-200'}`}>{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className={`text-base font-bold mb-2 ${isUser ? 'text-white' : 'text-slate-800'}`}>{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className={`text-sm font-bold mb-1.5 ${isUser ? 'text-white' : 'text-slate-700'}`}>{children}</h3>
        ),
        p: ({ children }) => (
          <p className="mb-2.5 last:mb-0 leading-relaxed">{children}</p>
        ),
        strong: ({ children }) => (
          <strong className={`font-bold ${isUser ? 'text-white' : 'text-emerald-700'}`}>{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic">{children}</em>
        ),
        ul: ({ children }) => (
          <ul className={`mb-3 space-y-1.5 ml-4 list-disc ${isUser ? 'marker:text-white/70' : 'marker:text-emerald-500'}`}>{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className={`mb-3 space-y-2 ml-4 list-decimal ${isUser ? 'marker:text-white/70' : 'marker:text-emerald-600 marker:font-bold'}`}>{children}</ol>
        ),
        li: ({ children }) => (
          <li className="leading-relaxed pl-1">{children}</li>
        ),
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
        blockquote: ({ children }) => (
          <blockquote className={`border-l-4 pl-3 my-3 py-1 ${
            isUser 
              ? 'border-white/50 bg-white/10 text-white/90' 
              : 'border-emerald-400 bg-emerald-50/50 text-slate-600'
          } rounded-r-lg`}>
            {children}
          </blockquote>
        ),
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
        hr: () => (
          <hr className={`my-4 border-t ${isUser ? 'border-white/30' : 'border-slate-200'}`} />
        ),
      }}
    >
      {processedContent}
    </ReactMarkdown>
  );
};

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDevice?: {
    name: string;
    thai_name: string;
    location_name: string;
  } | null;
}

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, selectedDevice }) => {
  // Track the current device name for cache key
  const currentDeviceKey = selectedDevice?.name || 'general';
  const previousDeviceKeyRef = useRef<string | null>(null);
  
  const getWelcomeMessage = (device?: typeof selectedDevice) => {
    if (device) {
      return `สวัสดีครับ! ผมคือ **${device.name.toUpperCase()} AI** ผู้ช่วยอัจฉริยะประจำ${device.thai_name} ตำแหน่ง ${device.location_name}\n\nผมพร้อมให้ข้อมูล วิเคราะห์สถานะ และช่วยแก้ไขปัญหาต่างๆ ของอุปกรณ์นี้ครับ มีอะไรให้ช่วยเหลือไหมครับ?`;
    }
    return 'สวัสดีครับ! ผมคือ Quality Brain AI ผู้ช่วยอัจฉริยะสำหรับระบบจัดการน้ำเสีย มีอะไรให้ช่วยเหลือครับ?';
  };

  const createWelcomeMessages = (device?: typeof selectedDevice): Message[] => [
    {
      id: 'welcome',
      role: 'assistant',
      content: getWelcomeMessage(device),
      timestamp: new Date(),
    }
  ];

  const [messages, setMessages] = useState<Message[]>(() => {
    // Check if there's cached messages for this device
    if (deviceChatHistoryCache[currentDeviceKey]) {
      return deviceChatHistoryCache[currentDeviceKey];
    }
    return createWelcomeMessages(selectedDevice);
  });
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Handle device change - this must run before the save effect
  useEffect(() => {
    // If this is the first mount, just set the ref
    if (previousDeviceKeyRef.current === null) {
      previousDeviceKeyRef.current = currentDeviceKey;
      return;
    }
    
    // If device changed
    if (currentDeviceKey !== previousDeviceKeyRef.current) {
      // Load cached messages for new device or create welcome message
      const cachedMessages = deviceChatHistoryCache[currentDeviceKey];
      if (cachedMessages) {
        setMessages(cachedMessages);
      } else {
        setMessages(createWelcomeMessages(selectedDevice));
      }
      previousDeviceKeyRef.current = currentDeviceKey;
    }
  }, [currentDeviceKey, selectedDevice]);

  // Save messages to cache whenever they change (but only for current device)
  useEffect(() => {
    if (messages.length > 0 && previousDeviceKeyRef.current === currentDeviceKey) {
      deviceChatHistoryCache[currentDeviceKey] = messages;
    }
  }, [messages, currentDeviceKey]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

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

    if (textareaRef.current) {
      textareaRef.current.style.height = '52px';
    }

    // Use device-specific chat API with device_id
    const deviceId = selectedDevice?.name || 'unknown';
    const aiResponseText = await sendMessageToDeviceChat(inputValue, deviceId);

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiResponseText,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, assistantMessage]);
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal Container - Large size from start */}
      <div 
        className="relative w-full h-[85vh] sm:h-[80vh] md:h-[85vh] max-w-5xl bg-white rounded-2xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-fadeIn"
        style={{ 
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
        }}
      >
        {/* Header */}
        <div className="bg-gradient-to-br from-[#10b981] via-[#059669] to-[#047857] p-4 sm:p-6 flex items-center justify-between shadow-lg relative overflow-hidden shrink-0">
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          <div className="absolute top-0 right-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2220%22%20height%3D%2220%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%2210%22%20cy%3D%2210%22%20r%3D%221%22%20fill%3D%22white%22%20fill-opacity%3D%220.1%22%2F%3E%3C%2Fsvg%3E')] opacity-50" />
          
          <div className="flex items-center gap-3 sm:gap-4 relative z-10">
            <div className="bg-white/20 p-3 sm:p-4 rounded-xl sm:rounded-2xl backdrop-blur-sm shadow-inner">
              <BotIcon className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <div>
              <h3 className="text-white font-bold text-lg sm:text-2xl leading-tight drop-shadow-sm">
                {selectedDevice ? `${selectedDevice.name.toUpperCase()} AI` : 'Quality Brain AI'}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2.5 h-2.5 bg-green-300 rounded-full animate-pulse shadow-sm shadow-green-400" />
                {selectedDevice ? (
                  <span className="text-emerald-100 text-xs sm:text-sm font-medium">
                    {selectedDevice.thai_name} • {selectedDevice.location_name}
                  </span>
                ) : (
                  <span className="text-emerald-100 text-xs sm:text-sm font-medium">ออนไลน์ พร้อมให้บริการ</span>
                )}
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 sm:p-3 hover:bg-white/20 rounded-xl transition-all text-white relative z-10 hover:scale-105 active:scale-95"
            aria-label="Close chat"
          >
            <XIcon className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>
        </div>

        {/* Messages Area - Large and spacious */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 md:p-8 lg:p-10 bg-gradient-to-b from-slate-50 to-white space-y-4 sm:space-y-5 min-h-0">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
            >
              <div 
                className={`max-w-[90%] sm:max-w-[75%] md:max-w-[70%] px-4 sm:px-5 py-3 sm:py-4 rounded-2xl text-sm sm:text-base leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-gradient-to-br from-[#10b981] to-[#059669] text-white rounded-br-md shadow-lg shadow-emerald-200/50' 
                    : 'bg-white text-slate-700 rounded-bl-md shadow-md border border-slate-100/80'
                }`}
                style={{ wordBreak: 'break-word', overflowWrap: 'break-word' }}
              >
                <MarkdownContent content={msg.content} isUser={msg.role === 'user'} />
                <div className={`text-[10px] sm:text-xs mt-2 ${msg.role === 'user' ? 'text-right text-white/70' : 'text-left text-slate-400'}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white text-slate-400 px-5 py-4 rounded-2xl rounded-bl-md border border-slate-100 shadow-md flex gap-2 items-center">
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                <span className="ml-2 text-sm text-slate-500">กำลังพิมพ์...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 sm:p-4 md:p-6 bg-white border-t border-slate-100 shadow-inner shrink-0">
          <form onSubmit={handleSendMessage} className="flex gap-3 sm:gap-4 items-end bg-slate-50 rounded-2xl p-2 sm:p-3 border border-slate-200 focus-within:border-emerald-300 focus-within:ring-2 focus-within:ring-emerald-100 transition-all">
            <textarea 
              ref={textareaRef}
              value={inputValue}
              onChange={(e) => {
                const value = e.target.value;
                if (value.length <= 1000) {
                  setInputValue(value);
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 150) + 'px';
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="พิมพ์ข้อความของคุณที่นี่..."
              rows={1}
              maxLength={1000}
              className="flex-1 px-3 sm:px-4 py-3 bg-transparent focus:outline-none text-sm sm:text-base resize-none overflow-y-auto placeholder:text-slate-400"
              style={{ height: '52px', maxHeight: '150px' }}
            />
            <button 
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center transition-all shrink-0 ${
                inputValue.trim() && !isLoading 
                  ? 'bg-gradient-to-br from-[#10b981] to-[#059669] text-white shadow-lg shadow-emerald-300/50 hover:shadow-xl hover:shadow-emerald-300/60 hover:scale-105 active:scale-95' 
                  : 'bg-slate-200 text-slate-400'
              }`}
            >
              <SendIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </form>
          
          {/* Info */}
          <div className="flex items-center justify-between mt-3 px-1">
            <p className="text-xs text-slate-400 hidden sm:block">กด Enter เพื่อส่ง, Shift + Enter เพื่อขึ้นบรรทัดใหม่</p>
            <div className="flex items-center gap-3 ml-auto">
              <div className="w-20 h-2 bg-slate-200 rounded-full overflow-hidden hidden sm:block">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    inputValue.length === 0 
                      ? 'bg-slate-300' 
                      : inputValue.length <= 600 
                        ? 'bg-emerald-400' 
                        : inputValue.length <= 800 
                          ? 'bg-amber-400' 
                          : 'bg-red-400'
                  }`}
                  style={{ width: `${(inputValue.length / 1000) * 100}%` }}
                />
              </div>
              <span className={`text-xs font-medium tabular-nums transition-colors duration-200 ${
                inputValue.length === 0 
                  ? 'text-slate-400' 
                  : inputValue.length <= 600 
                    ? 'text-emerald-500' 
                    : inputValue.length <= 800 
                      ? 'text-amber-500' 
                      : 'text-red-500'
              }`}>
                {inputValue.length}/1000
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatModal;
