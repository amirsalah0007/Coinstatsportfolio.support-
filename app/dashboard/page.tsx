"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { MessageCircle, Send, Clock, CheckCircle2, XCircle, Users } from 'lucide-react';

type Message = {
  id: string;
  conversation_id: string;
  sender_type: "customer" | "agent";
  sender_name: string;
  content: string;
  created_at: string;
};

type Conversation = {
  id: string;
  customer_name: string;
  customer_email: string;
  status: "active" | "resolved" | "closed";
  created_at: string;
  updated_at: string;
};

type ConversationWithMessages = Conversation & {
  messages: Message[];
  unread_count?: number;
};

export default function DashboardPage() {
  const [conversations, setConversations] = useState<ConversationWithMessages[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<ConversationWithMessages | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [agentName] = useState("Support Agent");
  const supabase = createClient();

  // Load all conversations
  const loadConversations = async () => {
    setIsLoading(true);
    try {
      const { data: convData, error: convError } = await supabase
        .from("conversations")
        .select("*")
        .order("updated_at", { ascending: false });

      if (convError) throw convError;

      // Load messages for each conversation
      const conversationsWithMessages = await Promise.all(
        (convData || []).map(async (conv) => {
          const { data: msgData } = await supabase
            .from("messages")
            .select("*")
            .eq("conversation_id", conv.id)
            .order("created_at", { ascending: true });

          return {
            ...conv,
            messages: msgData || [],
          };
        })
      );

      setConversations(conversationsWithMessages);

      // Update selected conversation if it exists
      if (selectedConversation) {
        const updated = conversationsWithMessages.find(
          (c) => c.id === selectedConversation.id
        );
        if (updated) {
          setSelectedConversation(updated);
        }
      }
    } catch (error) {
      console.error("Error loading conversations:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadConversations();
  }, []);

  // Subscribe to real-time updates for all conversations
  useEffect(() => {
    const conversationChannel = supabase
      .channel("all_conversations")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "conversations",
        },
        () => {
          loadConversations();
        }
      )
      .subscribe();

    const messageChannel = supabase
      .channel("all_messages")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
        },
        () => {
          loadConversations();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(conversationChannel);
      supabase.removeChannel(messageChannel);
    };
  }, [supabase]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const messageContent = newMessage;
    setNewMessage("");

    try {
      const { error } = await supabase.from("messages").insert({
        conversation_id: selectedConversation.id,
        sender_type: "agent",
        sender_name: agentName,
        content: messageContent,
      });

      if (error) throw error;
    } catch (error) {
      console.error("Error sending message:", error);
      setNewMessage(messageContent);
    }
  };

  const updateConversationStatus = async (
    conversationId: string,
    status: "active" | "resolved" | "closed"
  ) => {
    try {
      const { error } = await supabase
        .from("conversations")
        .update({ status })
        .eq("id", conversationId);

      if (error) throw error;
      loadConversations();
    } catch (error) {
      console.error("Error updating conversation status:", error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <Clock className="h-4 w-4" />;
      case "resolved":
        return <CheckCircle2 className="h-4 w-4" />;
      case "closed":
        return <XCircle className="h-4 w-4" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 border-green-200";
      case "resolved":
        return "bg-blue-100 text-blue-800 border-blue-200";
      case "closed":
        return "bg-slate-100 text-slate-800 border-slate-200";
      default:
        return "bg-slate-100 text-slate-800";
    }
  };

  const activeCount = conversations.filter((c) => c.status === "active").length;
  const resolvedCount = conversations.filter((c) => c.status === "resolved").length;

  return (
    <div className="flex h-screen flex-col bg-slate-50">
      {/* Header */}
      <div className="border-b bg-white shadow-sm">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600">
              <MessageCircle className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Support Dashboard</h1>
              <p className="text-xs text-muted-foreground">
                Manage customer conversations
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">{agentName}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Conversations List */}
        <div className="w-80 border-r bg-white">
          <div className="border-b p-4">
            <div className="flex gap-2">
              <Card className="flex-1 p-3">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{activeCount}</p>
                  <p className="text-xs text-muted-foreground">Active</p>
                </div>
              </Card>
              <Card className="flex-1 p-3">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{resolvedCount}</p>
                  <p className="text-xs text-muted-foreground">Resolved</p>
                </div>
              </Card>
            </div>
          </div>

          <ScrollArea className="h-[calc(100vh-12rem)]">
            <div className="p-2">
              {isLoading ? (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  Loading conversations...
                </div>
              ) : conversations.length === 0 ? (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  No conversations yet
                </div>
              ) : (
                conversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={`w-full rounded-lg p-3 text-left transition-colors hover:bg-slate-100 ${
                      selectedConversation?.id === conversation.id
                        ? "bg-blue-50 hover:bg-blue-50"
                        : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarFallback className="bg-slate-200 text-slate-700">
                            {conversation.customer_name.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">
                            {conversation.customer_name}
                          </p>
                          <p className="text-xs text-muted-foreground truncate">
                            {conversation.customer_email}
                          </p>
                          {conversation.messages.length > 0 && (
                            <p className="text-xs text-muted-foreground truncate mt-1">
                              {conversation.messages[conversation.messages.length - 1].content}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <Badge
                        variant="outline"
                        className={`text-xs ${getStatusColor(conversation.status)}`}
                      >
                        <span className="mr-1">{getStatusIcon(conversation.status)}</span>
                        {conversation.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {new Date(conversation.updated_at).toLocaleDateString()}
                      </span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div className="flex flex-1 flex-col">
          {selectedConversation ? (
            <>
              {/* Chat Header */}
              <div className="border-b bg-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-slate-200 text-slate-700">
                        {selectedConversation.customer_name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h2 className="font-semibold">
                        {selectedConversation.customer_name}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {selectedConversation.customer_email}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        updateConversationStatus(selectedConversation.id, "active")
                      }
                      disabled={selectedConversation.status === "active"}
                    >
                      Active
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        updateConversationStatus(selectedConversation.id, "resolved")
                      }
                      disabled={selectedConversation.status === "resolved"}
                    >
                      Resolve
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        updateConversationStatus(selectedConversation.id, "closed")
                      }
                      disabled={selectedConversation.status === "closed"}
                    >
                      Close
                    </Button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {selectedConversation.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.sender_type === "agent" ? "flex-row-reverse" : ""
                      }`}
                    >
                      <Avatar className="h-8 w-8 shrink-0">
                        <AvatarFallback
                          className={
                            message.sender_type === "agent"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-slate-200 text-slate-700"
                          }
                        >
                          {message.sender_name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`flex max-w-[70%] flex-col gap-1 ${
                          message.sender_type === "agent" ? "items-end" : ""
                        }`}
                      >
                        <span className="text-xs text-muted-foreground">
                          {message.sender_name}
                        </span>
                        <div
                          className={`rounded-2xl px-4 py-2 ${
                            message.sender_type === "agent"
                              ? "bg-blue-600 text-white"
                              : "bg-white text-slate-900 shadow-sm border"
                          }`}
                        >
                          <p className="text-sm leading-relaxed">
                            {message.content}
                          </p>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(message.created_at).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="border-t bg-white p-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type your response..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="flex-1"
                  />
                  <Button
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                    size="icon"
                    className="shrink-0"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center">
              <div className="text-center">
                <MessageCircle className="mx-auto h-12 w-12 text-muted-foreground" />
                <h3 className="mt-4 text-lg font-semibold">
                  No conversation selected
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Select a conversation from the list to start chatting
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
