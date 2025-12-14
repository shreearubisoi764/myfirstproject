'use client';

import { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { assistExpertChatWithAIChatbot } from '@/ai/flows/assist-expert-chat-with-ai-chatbot';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { GlassCard } from '../ui/glass-card';

type Message = {
  id: string;
  text: string;
  sender: 'user' | 'expert' | 'ai';
};

const expertAvatar = "https://picsum.photos/seed/expert/100/100";
const userAvatar = "https://picsum.photos/seed/user2/100/100";

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'Hi there! I\'m having an issue with my tomato plants. The leaves are turning yellow.', sender: 'user' },
    { id: '2', text: 'Hello! I can help with that. Could you describe the yellowing pattern? Is it all over the leaf or in spots?', sender: 'expert' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (input.trim() === '') return;
    setIsLoading(true);

    const userMessage: Message = { id: Date.now().toString(), text: input, sender: 'user' };
    const currentMessages = [...messages, userMessage];
    setMessages(currentMessages);
    setInput('');

    const chatHistory = currentMessages.map(m => `${m.sender}: ${m.text}`).join('\n');
    
    try {
      const aiResponse = await assistExpertChatWithAIChatbot({
        query: input,
        chatHistory: chatHistory,
      });

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse.response,
        sender: 'ai',
      };
      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error('AI chat failed:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Sorry, I had trouble connecting. Please try again.',
        sender: 'ai',
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
        setIsLoading(false);
    }
  };

  const MessageBubble = ({ msg }: { msg: Message }) => {
    const isUser = msg.sender === 'user';
    const isAi = msg.sender === 'ai';
    
    return (
        <div className={cn("flex items-end gap-2", isUser ? "justify-end" : "justify-start")}>
            {!isUser && (
                <Avatar className="h-8 w-8">
                    {isAi ? <Bot className="w-full h-full p-1 bg-primary/20 text-primary rounded-full" /> : <AvatarImage src={expertAvatar} />}
                    <AvatarFallback>{isAi ? 'AI' : 'E'}</AvatarFallback>
                </Avatar>
            )}
            <div className={cn(
                "max-w-md rounded-2xl px-4 py-2",
                isUser ? "bg-primary text-primary-foreground rounded-br-none" : "bg-white/50 rounded-bl-none",
                isAi && "bg-primary/10 border border-primary/30 text-primary-foreground"
            )}>
                <p className="text-sm">{msg.text}</p>
            </div>
             {isUser && (
                <Avatar className="h-8 w-8">
                    <AvatarImage src={userAvatar} />
                    <AvatarFallback><User /></AvatarFallback>
                </Avatar>
            )}
        </div>
    )
  }

  return (
    <GlassCard className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center p-4 border-b border-white/20">
        <Avatar>
          <AvatarImage src={expertAvatar} />
          <AvatarFallback>E</AvatarFallback>
        </Avatar>
        <div className="ml-4">
          <p className="font-semibold">Dr. Anya Sharma</p>
          <p className="text-sm text-foreground/70">Crop Specialist</p>
        </div>
      </div>
      <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
        <div className="space-y-4">
            {messages.map((msg) => <MessageBubble key={msg.id} msg={msg}/>)}
            {isLoading && (
                 <div className="flex items-end gap-2 justify-start">
                    <Avatar className="h-8 w-8">
                        <Bot className="w-full h-full p-1 bg-primary/20 text-primary rounded-full" />
                    </Avatar>
                    <div className="bg-primary/10 border border-primary/30 text-primary-foreground rounded-2xl px-4 py-2 rounded-bl-none">
                       <Loader2 className="w-5 h-5 animate-spin"/>
                    </div>
                </div>
            )}
        </div>
      </ScrollArea>
      <div className="p-4 border-t border-white/20">
        <div className="relative">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !isLoading && handleSend()}
            placeholder="Ask a question or get help from AI..."
            className="pr-12 rounded-full bg-white/30 placeholder:text-foreground/60"
            disabled={isLoading}
          />
          <Button
            type="submit"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
            onClick={handleSend}
            disabled={isLoading}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </GlassCard>
  );
}
