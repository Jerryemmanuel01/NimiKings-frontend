"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import { useAuthSession } from "./useAuthSession";
import {
  useGetUserConversationsQuery,
  useGetOrCreateConversationMutation,
  useGetConversationMessagesQuery,
  useSendConversationMessageMutation,
  useDeleteConversationMessageMutation,
  useGetMyAssignedAgentsQuery,
} from "@/lib/features/customer/customerApi";
import { ChatMessageItem, ConversationItem } from "@/types/customer";

export interface DisplayChatMessage extends ChatMessageItem {
  deliveryStatus?: "SENDING" | "SENT" | "FAILED";
  isOptimistic?: boolean;
  isDeleting?: boolean;
}

export function useCustomerMessages() {
  const { user: currentUser } = useAuthSession();
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [pendingMessages, setPendingMessages] = useState<DisplayChatMessage[]>(
    []
  );
  const [deletingMessageIds, setDeletingMessageIds] = useState<
    Record<string, boolean>
  >({});
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);

  const {
    data: conversations = [],
    isLoading: isLoadingConversations,
    refetch: refetchConversations,
  } = useGetUserConversationsQuery();

  const { data: myAgentsData } = useGetMyAssignedAgentsQuery();

  // Auto-select first conversation when loaded
  useEffect(() => {
    if (!selectedConversationId && conversations.length > 0) {
      setSelectedConversationId(conversations[0].id);
    }
  }, [conversations, selectedConversationId]);

  const {
    data: messagesResponse,
    isLoading: isLoadingMessages,
    isFetching: isFetchingMessages,
    refetch: refetchMessages,
  } = useGetConversationMessagesQuery(
    { conversationId: selectedConversationId || "", page: 1, limit: 50 },
    { skip: !selectedConversationId }
  );

  const [getOrCreateConversation, { isLoading: isCreatingConversation }] =
    useGetOrCreateConversationMutation();
  const [sendMessage, { isLoading: isSending }] =
    useSendConversationMessageMutation();
  const [deleteMessage, { isLoading: isDeletingMessage }] =
    useDeleteConversationMessageMutation();

  const scrollToBottom = useCallback((behavior: ScrollBehavior = "smooth") => {
    requestAnimationFrame(() => {
      if (messagesContainerRef.current) {
        messagesContainerRef.current.scrollTo({
          top: messagesContainerRef.current.scrollHeight,
          behavior,
        });
      }
    });
  }, []);

  const getOtherParticipant = (conv: ConversationItem) => {
    const other = conv.participants.find(
      (p) => p.user.id !== currentUser?.id
    )?.user;
    return other || conv.participants[0]?.user;
  };

  const filteredConversations = useMemo(() => {
    if (!searchQuery.trim()) return conversations;
    const q = searchQuery.toLowerCase();
    return conversations.filter((conv) => {
      const other = getOtherParticipant(conv);
      const fullName = `${other?.firstName || ""} ${
        other?.lastName || ""
      }`.toLowerCase();
      const lastMsg = conv.lastMessage?.content?.toLowerCase() || "";
      return fullName.includes(q) || lastMsg.includes(q);
    });
  }, [conversations, searchQuery, currentUser?.id]);

  const activeConversation = useMemo(
    () =>
      conversations.find((c) => c.id === selectedConversationId) || null,
    [conversations, selectedConversationId]
  );

  // Merge server messages with optimistic in-flight/failed messages and deletion status
  // Strictly ordered chronologically: oldest at the top, most recent at the bottom
  const messages: DisplayChatMessage[] = useMemo(() => {
    const rawServerMessages = (messagesResponse?.data || []).map((msg) => ({
      ...msg,
      deliveryStatus: "SENT" as const,
      isOptimistic: false,
      isDeleting: !!deletingMessageIds[msg.id],
    }));

    const currentThreadPending = pendingMessages.filter(
      (m) => m.conversationId === selectedConversationId
    );

    const combined = [...rawServerMessages, ...currentThreadPending];
    return combined.sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  }, [
    messagesResponse,
    pendingMessages,
    selectedConversationId,
    deletingMessageIds,
  ]);

  // Auto-scroll message stream to the bottom when messages load or update
  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages.length, selectedConversationId]);

  const assignedAgents = useMemo(
    () => myAgentsData?.data || [],
    [myAgentsData]
  );

  const handleStartChatWithAgent = async (agentId: string) => {
    try {
      const conv = await getOrCreateConversation({
        recipientId: agentId,
        type: "DIRECT",
      }).unwrap();
      setSelectedConversationId(conv.id);
    } catch {
      // Handled gracefully
    }
  };

  const dispatchOptimisticSend = async (
    conversationId: string,
    text: string,
    tempId: string
  ) => {
    try {
      await sendMessage({
        conversationId,
        content: text,
        messageType: "TEXT",
      }).unwrap();

      // Remove optimistic placeholder once real message is in RTK Query cache
      setPendingMessages((prev) => prev.filter((m) => m.id !== tempId));
    } catch {
      // Keep bubble visible and mark as FAILED so user can retry or dismiss
      setPendingMessages((prev) =>
        prev.map((m) =>
          m.id === tempId ? { ...m, deliveryStatus: "FAILED" } : m
        )
      );
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedConversationId || !messageInput.trim()) return;

    const text = messageInput.trim();
    const targetConversationId = selectedConversationId;
    const tempId = `optimistic-${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 7)}`;

    const optimisticMsg: DisplayChatMessage = {
      id: tempId,
      conversationId: targetConversationId,
      senderId: currentUser?.id || "",
      content: text,
      messageType: "TEXT",
      attachmentUrl: null,
      createdAt: new Date().toISOString(),
      deletedAt: null,
      sender: {
        id: currentUser?.id || "",
        firstName: currentUser?.firstName || "You",
        lastName: currentUser?.lastName || "",
        email: currentUser?.email || "",
      },
      deliveryStatus: "SENDING",
      isOptimistic: true,
    };

    // Immediately append optimistic bubble and clear input without blocking
    setPendingMessages((prev) => [...prev, optimisticMsg]);
    setMessageInput("");
    scrollToBottom("smooth");

    await dispatchOptimisticSend(targetConversationId, text, tempId);
  };

  const handleRetryMessage = async (tempId: string) => {
    const target = pendingMessages.find((m) => m.id === tempId);
    if (!target) return;

    setPendingMessages((prev) =>
      prev.map((m) =>
        m.id === tempId ? { ...m, deliveryStatus: "SENDING" } : m
      )
    );

    await dispatchOptimisticSend(
      target.conversationId,
      target.content,
      tempId
    );
  };

  const handleDismissFailedMessage = (tempId: string) => {
    setPendingMessages((prev) => prev.filter((m) => m.id !== tempId));
  };

  const handleDeleteMessage = async (messageId: string) => {
    if (!selectedConversationId || deletingMessageIds[messageId]) return;

    setDeletingMessageIds((prev) => ({ ...prev, [messageId]: true }));
    try {
      await deleteMessage({
        conversationId: selectedConversationId,
        messageId,
      }).unwrap();
    } catch {
      // Rollback handled by RTK Query onQueryStarted + state cleanup below
    } finally {
      setDeletingMessageIds((prev) => {
        const next = { ...prev };
        delete next[messageId];
        return next;
      });
    }
  };

  return {
    currentUser,
    conversations: filteredConversations,
    activeConversation,
    selectedConversationId,
    setSelectedConversationId,
    messages,
    assignedAgents,
    messageInput,
    setMessageInput,
    searchQuery,
    setSearchQuery,
    isLoadingConversations,
    isLoadingMessages,
    isFetchingMessages,
    isCreatingConversation,
    isSending,
    isDeletingMessage,
    deletingMessageIds,
    getOtherParticipant,
    handleStartChatWithAgent,
    handleSendMessage,
    handleRetryMessage,
    handleDismissFailedMessage,
    handleDeleteMessage,
    refetchConversations,
    refetchMessages,
    messagesContainerRef,
  };
}

