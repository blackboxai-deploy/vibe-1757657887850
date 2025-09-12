'use client';

import { useState, useEffect } from 'react';
import { useChatStore } from '@/lib/chat-store';
import type { Conversation } from '@/lib/chat-store';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import ChatContainer from '@/components/chat/ChatContainer';
import { Button } from '@/components/ui/button';
import { PlusCircle, MessageCircle, Sparkles, Code, FileText, Image } from 'lucide-react';

export default function HomePage() {
  const { 
    currentConversation, 
    conversations, 
    sidebarOpen,
    createConversation,
    setCurrentConversation 
  } = useChatStore();
  
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const handleNewChat = () => {
    createConversation('New Chat');
  };

  const handleSelectConversation = (conversation: Conversation) => {
    setCurrentConversation(conversation);
  };

  return (
    <>
      {/* Sidebar */}
      {sidebarOpen && (
        <div className="w-64 border-r border-border bg-card flex flex-col">
          <Sidebar 
            conversations={conversations}
            currentConversation={currentConversation}
            onSelectConversation={handleSelectConversation}
            onNewChat={handleNewChat}
            isOpen={sidebarOpen}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        
        <main className="flex-1 overflow-hidden">
          {currentConversation ? (
            <ChatContainer />
          ) : (
            <WelcomeScreen onNewChat={handleNewChat} />
          )}
        </main>
      </div>
    </>
  );
}

function WelcomeScreen({ onNewChat }: { onNewChat: () => void }) {
  const welcomePrompts = [
    {
      title: "Code Assistant",
      description: "Help me write, debug, or explain code",
      icon: <Code className="h-6 w-6" />,
      prompt: "I need help with coding. Can you assist me with writing, debugging, or explaining code?",
    },
    {
      title: "Document Analysis",
      description: "Analyze and summarize documents",
      icon: <FileText className="h-6 w-6" />,
      prompt: "I'd like to analyze a document. Can you help me understand and summarize its contents?",
    },
    {
      title: "Image Analysis",
      description: "Describe and analyze images",
      icon: <Image className="h-6 w-6" />,
      prompt: "I have an image I'd like you to analyze. Can you describe what you see and provide insights?",
    },
    {
      title: "Creative Writing",
      description: "Generate creative content and stories",
      icon: <Sparkles className="h-6 w-6" />,
      prompt: "I'm looking for help with creative writing. Can you help me brainstorm ideas or write content?",
    },
  ];

  const handlePromptClick = (prompt: string) => {
    onNewChat();
    // The prompt will be automatically filled in the chat input
    setTimeout(() => {
      const event = new CustomEvent('welcomePrompt', { detail: { prompt } });
      window.dispatchEvent(event);
    }, 100);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-4xl w-full text-center space-y-8">
        {/* Hero Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-lg opacity-20 animate-pulse"></div>
              <div className="relative bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-4">
                <MessageCircle className="h-12 w-12 text-white" />
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Advanced AI Assistant
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience next-generation AI with multi-modal capabilities, code execution, 
            document analysis, and advanced reasoning. Start a conversation below.
          </p>
        </div>

        {/* Quick Start Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onNewChat}
            size="lg"
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            <PlusCircle className="mr-2 h-5 w-5" />
            Start New Chat
          </Button>
        </div>

        {/* Example Prompts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12">
          {welcomePrompts.map((item, index) => (
            <button
              key={index}
              onClick={() => handlePromptClick(item.prompt)}
              className="group p-6 rounded-xl border border-border hover:border-primary/50 transition-all duration-200 hover:shadow-lg hover:shadow-primary/10 text-left bg-card hover:bg-card/80"
            >
              <div className="flex items-start space-x-4">
                <div className="shrink-0 p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
                  {item.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Features */}
        <div className="mt-16 pt-8 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-muted-foreground">
            <div className="text-center">
              <div className="font-semibold text-foreground">Multi-Modal</div>
              <div>Text, images, documents</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-foreground">Code Execution</div>
              <div>Run code safely</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-foreground">File Analysis</div>
              <div>PDFs, images, data</div>
            </div>
            <div className="text-center">
              <div className="font-semibold text-foreground">Streaming</div>
              <div>Real-time responses</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}