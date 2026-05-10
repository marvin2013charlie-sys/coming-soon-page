import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Minimize2 } from 'lucide-react';

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: "Hi! I'm the CivicBot AI Assistant. How can I help you today?",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen, isMinimized]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');

    // Add user message to chat
    setMessages(prev => [...prev, {
      type: 'user',
      text: userMessage,
      timestamp: new Date()
    }]);

    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: userMessage,
          session_id: sessionId
        })
      });

      const data = await response.json();

      if (response.ok) {
        // Store session ID for conversation continuity
        if (!sessionId) {
          setSessionId(data.session_id);
        }

        // Add bot response
        setMessages(prev => [...prev, {
          type: 'bot',
          text: data.response,
          timestamp: new Date()
        }]);
      } else {
        throw new Error('Failed to get response');
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        type: 'bot',
        text: "I apologize, but I'm having trouble connecting right now. Please try again or email us at info@civicbot.co.uk",
        timestamp: new Date()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    setIsMinimized(false);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-body max-md:bottom-4 max-md:right-4 max-md:left-4">
      {/* Chat Window */}
      {isOpen && (
        <div 
          className={`mb-4 bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden transition-all duration-300 ${
            isMinimized ? 'h-16' : 'h-[600px] max-md:h-[70vh]'
          } w-[380px] max-md:w-full flex flex-col`}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] p-4 max-md:p-3 flex items-center justify-between text-white">
            <div className="flex items-center gap-3 max-md:gap-2">
              <div className="w-10 h-10 max-md:w-8 max-md:h-8 rounded-full bg-white/20 flex items-center justify-center">
                <MessageCircle className="w-5 h-5 max-md:w-4 max-md:h-4" />
              </div>
              <div>
                <h3 className="font-semibold text-sm max-md:text-xs">CivicBot Assistant</h3>
                <p className="text-xs max-md:text-[10px] text-white/80">AI-powered support</p>
              </div>
            </div>
            <div className="flex items-center gap-2 max-md:gap-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
              >
                <Minimize2 className="w-4 h-4 max-md:w-3.5 max-md:h-3.5" />
              </button>
              <button
                onClick={toggleChat}
                className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
              >
                <X className="w-4 h-4 max-md:w-3.5 max-md:h-3.5" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                        msg.type === 'user'
                          ? 'bg-[#8B5CF6] text-white rounded-br-sm'
                          : 'bg-white border border-stone-200 text-stone-900 rounded-bl-sm'
                      }`}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                      <p className={`text-[10px] mt-1 ${
                        msg.type === 'user' ? 'text-white/70' : 'text-stone-400'
                      }`}>
                        {formatTime(msg.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-stone-200 rounded-2xl rounded-bl-sm px-4 py-3">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 max-md:p-3 bg-white border-t border-stone-200">
                <div className="flex gap-2">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-2.5 max-md:px-3 max-md:py-2 max-md:text-sm border border-stone-200 rounded-full focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] focus:border-transparent text-sm"
                    disabled={isLoading}
                  />
                  <button
                    onClick={handleSendMessage}
                    disabled={isLoading || !inputMessage.trim()}
                    className="bg-[#8B5CF6] hover:bg-[#7C3AED] text-white p-2.5 max-md:p-2 rounded-full transition-colors disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                  >
                    <Send className="w-5 h-5 max-md:w-4 max-md:h-4" />
                  </button>
                </div>
                <p className="text-[10px] max-md:text-[9px] text-stone-400 mt-2 text-center">
                  Powered by AI • Free support for CivicBot
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={toggleChat}
        className="bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white w-16 h-16 max-md:w-14 max-md:h-14 rounded-full shadow-2xl hover:shadow-[0_8px_24px_rgba(139,92,246,0.4)] transition-all duration-300 hover:scale-110 flex items-center justify-center group ml-auto"
      >
        {isOpen ? (
          <X className="w-7 h-7 max-md:w-6 max-md:h-6 group-hover:rotate-90 transition-transform duration-300" />
        ) : (
          <MessageCircle className="w-7 h-7 max-md:w-6 max-md:h-6 group-hover:scale-110 transition-transform duration-300" />
        )}
        {/* Notification Dot */}
        {!isOpen && (
          <span className="absolute top-1 right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse"></span>
        )}
      </button>
    </div>
  );
};

export default ChatbotWidget;
