import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Message {
  id: string;
  conversationId: string;
  sender: "user" | "admin";
  text: string;
  timestamp: number;
  userName?: string;
}

export interface Conversation {
  id: string;
  userName: string;
  userEmail: string;
  messages: Message[];
  status: "open" | "closed";
  createdAt: number;
  lastMessageAt: number;
}

interface SupportContextType {
  conversations: Conversation[];
  sendMessage: (conversationId: string, text: string, isAdmin: boolean) => void;
  createConversation: (userName: string, userEmail: string, initialMessage: string) => string;
  closeConversation: (conversationId: string) => void;
  reopenConversation: (conversationId: string) => void;
  deleteConversation: (conversationId: string) => void;
  getConversation: (conversationId: string) => Conversation | undefined;
  getCurrentUserConversation: () => Conversation | undefined;
}

const SupportContext = createContext<SupportContextType | undefined>(undefined);

export function SupportProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>([]);

  useEffect(() => {
    // Load conversations from localStorage
    const stored = localStorage.getItem("smartpss_support");
    if (stored) {
      try {
        setConversations(JSON.parse(stored));
      } catch (e) {
        console.error("Failed to parse support conversations", e);
      }
    }
  }, []);

  const saveConversations = (convs: Conversation[]) => {
    localStorage.setItem("smartpss_support", JSON.stringify(convs));
    setConversations(convs);
  };

  const createConversation = (userName: string, userEmail: string, initialMessage: string): string => {
    const conversationId = `conv_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const newConversation: Conversation = {
      id: conversationId,
      userName,
      userEmail,
      messages: [
        {
          id: messageId,
          conversationId,
          sender: "user",
          text: initialMessage,
          timestamp: Date.now(),
          userName,
        },
      ],
      status: "open",
      createdAt: Date.now(),
      lastMessageAt: Date.now(),
    };

    const updatedConversations = [...conversations, newConversation];
    saveConversations(updatedConversations);
    
    // Store user's conversation ID
    localStorage.setItem("smartpss_user_conversation", conversationId);
    
    return conversationId;
  };

  const sendMessage = (conversationId: string, text: string, isAdmin: boolean) => {
    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const conversation = conversations.find(c => c.id === conversationId);

    if (!conversation) return;

    const newMessage: Message = {
      id: messageId,
      conversationId,
      sender: isAdmin ? "admin" : "user",
      text,
      timestamp: Date.now(),
      userName: isAdmin ? "Admin" : conversation.userName,
    };

    const updatedConversations = conversations.map(conv => {
      if (conv.id === conversationId) {
        return {
          ...conv,
          messages: [...conv.messages, newMessage],
          lastMessageAt: Date.now(),
        };
      }
      return conv;
    });

    saveConversations(updatedConversations);
  };

  const closeConversation = (conversationId: string) => {
    const updatedConversations = conversations.map(conv => {
      if (conv.id === conversationId) {
        return { ...conv, status: "closed" as const };
      }
      return conv;
    });
    saveConversations(updatedConversations);
  };

  const reopenConversation = (conversationId: string) => {
    const updatedConversations = conversations.map(conv => {
      if (conv.id === conversationId) {
        return { ...conv, status: "open" as const };
      }
      return conv;
    });
    saveConversations(updatedConversations);
  };

  const deleteConversation = (conversationId: string) => {
    const updatedConversations = conversations.filter(conv => conv.id !== conversationId);
    saveConversations(updatedConversations);
    
    // Also remove from user storage if it was theirs
    const userConvId = localStorage.getItem("smartpss_user_conversation");
    if (userConvId === conversationId) {
      localStorage.removeItem("smartpss_user_conversation");
    }
  };

  const getConversation = (conversationId: string): Conversation | undefined => {
    return conversations.find(c => c.id === conversationId);
  };

  const getCurrentUserConversation = (): Conversation | undefined => {
    const userConvId = localStorage.getItem("smartpss_user_conversation");
    if (!userConvId) return undefined;
    return conversations.find(c => c.id === userConvId);
  };

  return (
    <SupportContext.Provider
      value={{
        conversations,
        sendMessage,
        createConversation,
        closeConversation,
        reopenConversation,
        deleteConversation,
        getConversation,
        getCurrentUserConversation,
      }}
    >
      {children}
    </SupportContext.Provider>
  );
}

export function useSupport() {
  const context = useContext(SupportContext);
  if (!context) {
    throw new Error("useSupport must be used within a SupportProvider");
  }
  return context;
}
