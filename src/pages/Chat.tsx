import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from '@/components/Layout';
import ChatSidebar from '@/components/chat/ChatSidebar';
import ChatBubble from '@/components/chat/ChatBubble';
import ChatInput from '@/components/chat/ChatInput';
import TypingIndicator from '@/components/chat/TypingIndicator';
import { Moon, Star, Menu, X, Wifi, WifiOff } from 'lucide-react';
import {
  ChatMessage,
  ChatRoom,
  mockChatRooms,
  mockInitialMessages,
  getRandomBotMessage,
} from '@/lib/chat-data';

const ChatPage = () => {
  const [searchParams] = useSearchParams();
  const roomParam = searchParams.get('room');
  const [rooms] = useState<ChatRoom[]>(mockChatRooms);
  const [activeRoomId, setActiveRoomId] = useState(roomParam || 'bot-daily');
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(mockInitialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeRoom = rooms.find((r) => r.id === activeRoomId)!;

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, activeRoomId, scrollToBottom]);

  // Simulate bot/astrologer reply
  const simulateReply = useCallback(
    (roomId: string) => {
      const room = rooms.find((r) => r.id === roomId);
      if (!room) return;

      setIsTyping(true);

      const delay = room.type === 'horoscope-bot' ? 1500 : 2500;

      setTimeout(() => {
        setIsTyping(false);
        const replyText =
          room.type === 'horoscope-bot'
            ? getRandomBotMessage()
            : "I see interesting planetary alignments in your chart. Let me analyze this further and share my insights with you. 🌟";

        const reply: ChatMessage = {
          id: Date.now().toString(),
          sender: room.type === 'horoscope-bot' ? 'bot' : 'astrologer',
          senderName: room.name,
          text: replyText,
          timestamp: new Date(),
          avatar: room.avatar,
        };

        setMessages((prev) => ({
          ...prev,
          [roomId]: [...(prev[roomId] || []), reply],
        }));
      }, delay);
    },
    [rooms],
  );

  const handleSend = (text: string) => {
    const msg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      senderName: 'You',
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => ({
      ...prev,
      [activeRoomId]: [...(prev[activeRoomId] || []), msg],
    }));

    // Auto-reply
    simulateReply(activeRoomId);
  };

  const handleTyping = () => {
    // Could debounce and emit typing event
  };

  const currentMessages = messages[activeRoomId] || [];

  return (
    <Layout>
      <section className="pt-20 pb-0 h-screen flex flex-col">
        <div className="flex-1 flex overflow-hidden container mx-auto px-0 md:px-4 pb-4">
          {/* Mobile sidebar toggle */}
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className="md:hidden fixed top-24 left-4 z-30 p-2 rounded-full glass-card"
          >
            {showSidebar ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Sidebar */}
          <AnimatePresence>
            {(showSidebar || typeof window !== 'undefined') && (
              <motion.div
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                className={`${
                  showSidebar ? 'fixed inset-y-0 left-0 z-20 w-80 pt-20' : 'hidden'
                } md:relative md:block md:w-80 shrink-0 glass-card md:rounded-l-xl md:rounded-r-none border-r border-border`}
              >
                <ChatSidebar
                  rooms={rooms}
                  activeRoomId={activeRoomId}
                  onSelectRoom={(id) => {
                    setActiveRoomId(id);
                    setShowSidebar(false);
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col glass-card md:rounded-l-none md:rounded-r-xl">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-cosmic flex items-center justify-center text-lg">
                    {activeRoom.avatar}
                  </div>
                  {activeRoom.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full border-2 border-card" />
                  )}
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold flex items-center gap-1.5">
                    {activeRoom.name}
                    {activeRoom.type === 'horoscope-bot' && (
                      <Star className="w-3.5 h-3.5 text-accent" />
                    )}
                  </h3>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    {activeRoom.online ? (
                      <>
                        <Wifi className="w-3 h-3 text-success" /> Online
                      </>
                    ) : (
                      <>
                        <WifiOff className="w-3 h-3" /> Offline
                      </>
                    )}
                  </span>
                </div>
              </div>
              {activeRoom.type === 'horoscope-bot' && (
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-accent/10 border border-accent/20">
                  <Moon className="w-3.5 h-3.5 text-accent" />
                  <span className="text-[11px] text-accent font-medium">AI Bot</span>
                </div>
              )}
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {currentMessages.map((msg) => (
                <ChatBubble key={msg.id} message={msg} />
              ))}
              <AnimatePresence>
                {isTyping && <TypingIndicator name={activeRoom.name} />}
              </AnimatePresence>
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <ChatInput onSend={handleSend} onTyping={handleTyping} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ChatPage;
