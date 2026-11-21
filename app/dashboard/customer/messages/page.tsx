"use client";

import React from "react";
import {
  MessageSquare,
  Send,
  Search,
  Trash2,
  Phone,
  Mail,
  ShieldCheck,
  UserCheck,
  RefreshCw,
  Loader2,
  CheckCheck,
  AlertCircle,
  RotateCcw,
  X,
} from "lucide-react";
import { useCustomerMessages } from "@/hooks/useCustomerMessages";

export default function CustomerMessagesPage() {
  const {
    currentUser,
    conversations,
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
    getOtherParticipant,
    handleStartChatWithAgent,
    handleSendMessage,
    handleRetryMessage,
    handleDismissFailedMessage,
    handleDeleteMessage,
    refetchConversations,
    refetchMessages,
    messagesContainerRef,
  } = useCustomerMessages();

  const activeRecipient = activeConversation
    ? getOtherParticipant(activeConversation)
    : null;

  return (
    <div className="space-y-5">
      {/* ======================================================== */}
      {/* 1. HEADER & ASSIGNED CONSULTANTS BAR                     */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl p-5 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-green">
            <MessageSquare className="w-4 h-4 text-gold" />
            <span>Encrypted Client-Advisor Communications</span>
          </div>
          <h1 className="font-serif-display text-2xl text-text-primary mt-0.5">
            Consultant Advisory Desk
          </h1>
        </div>

        {/* Assigned Consultants Quick-Connect Pills */}
        {assignedAgents.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold uppercase tracking-wider text-text-secondary flex items-center gap-1 mr-1">
              <UserCheck className="w-3.5 h-3.5 text-green" />
              <span>Your Advisors:</span>
            </span>
            {assignedAgents.map((agent) => (
              <button
                key={agent.id}
                onClick={() => handleStartChatWithAgent(agent.id)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-surface hover:bg-green text-text-primary hover:text-white border border-border-light transition-all"
              >
                <span className="w-2 h-2 rounded-full bg-green" />
                <span>
                  {agent.firstName} {agent.lastName}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* 2. SPLIT-PANE INSTITUTIONAL MESSAGING SUITE              */}
      {/* ======================================================== */}
      <div className="bg-white border border-border-light rounded-2xl shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12 min-h-[400px]">
        {/* LEFT PANE (4 Cols): Thread Directory */}
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border-light flex flex-col">
          <div className="p-4 border-b border-bg-elevated space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                Active Threads ({conversations.length})
              </span>
              <button
                onClick={() => refetchConversations()}
                className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-surface"
                title="Refresh threads"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search advisor or message..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-surface border border-border-light text-xs text-text-primary focus:outline-none focus:border-green"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-bg-elevated max-h-[500px]">
            {isLoadingConversations ? (
              <div className="p-6 text-center text-xs text-text-secondary">
                Loading conversations...
              </div>
            ) : conversations.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <MessageSquare className="w-7 h-7 text-text-muted mx-auto" />
                <p className="text-xs font-semibold text-text-primary">
                  No Active Conversations
                </p>
                <p className="text-[11px] text-text-secondary leading-relaxed">
                  Select an assigned advisor above or message a consultant from your Enquiries or Inspections page.
                </p>
              </div>
            ) : (
              conversations.map((conv) => {
                const other = getOtherParticipant(conv);
                const isSelected = conv.id === selectedConversationId;
                const initials = `${other?.firstName?.[0] || "N"}${
                  other?.lastName?.[0] || "K"
                }`.toUpperCase();

                return (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversationId(conv.id)}
                    className={`w-full text-left p-4 transition-colors flex items-start gap-3 ${
                      isSelected
                        ? "bg-gold-pale border-l-4 border-l-green"
                        : "hover:bg-surface"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-green text-gold font-bold text-xs flex items-center justify-center shrink-0">
                      {initials}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-text-primary truncate">
                          {other?.firstName} {other?.lastName}
                        </span>
                        {conv.unreadCount > 0 && (
                          <span className="px-1.5 py-0.5 rounded-full bg-green text-white text-[10px] font-bold">
                            {conv.unreadCount}
                          </span>
                        )}
                      </div>

                      {other?.agentProfile?.agentCode && (
                        <span className="block text-[10px] font-mono text-green">
                          {other.agentProfile.agentCode}
                        </span>
                      )}

                      <p className="text-[11px] text-text-secondary truncate mt-1">
                        {conv.lastMessage?.content || "No messages yet"}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT PANE (8 Cols): Active Conversation Stream */}
        <div className="lg:col-span-8 flex flex-col justify-between bg-surface">
          {!activeConversation ? (
            <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
              <div className="w-14 h-14 rounded-2xl bg-white border border-border-light flex items-center justify-center text-green mb-3 shadow-xs">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-serif-display text-lg text-text-primary">
                Select an Advisory Conversation
              </h3>
              <p className="text-xs text-text-secondary max-w-sm mt-1">
                Choose a conversation from the left directory to review messages, share survey queries, or coordinate site visits.
              </p>
            </div>
          ) : (
            <>
              {/* Active Recipient Header */}
              <div className="px-6 py-4 bg-white border-b border-border-light flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green text-gold font-bold text-xs flex items-center justify-center">
                    {activeRecipient?.firstName?.[0]}
                    {activeRecipient?.lastName?.[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-sm text-text-primary">
                        {activeRecipient?.firstName} {activeRecipient?.lastName}
                      </h3>
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-green/10 text-green text-[10px] font-bold">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Verified Consultant</span>
                      </span>
                    </div>
                    <p className="text-[11px] text-text-secondary">
                      {activeRecipient?.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {activeRecipient?.phone && (
                    <a
                      href={`tel:${activeRecipient.phone}`}
                      className="p-2 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-green"
                      title="Call Consultant"
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                  )}
                  {activeRecipient?.email && (
                    <a
                      href={`mailto:${activeRecipient.email}`}
                      className="p-2 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-text-secondary"
                      title="Email Consultant"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    onClick={() => refetchMessages()}
                    className="p-2 rounded-xl border border-border-light bg-surface hover:bg-bg-elevated text-text-secondary"
                    title="Sync messages"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Message History Stream */}
              <div
                ref={messagesContainerRef}
                className="flex-1 p-6 overflow-y-auto space-y-4 max-h-[430px]"
              >
                {isLoadingMessages ? (
                  <div className="text-center py-12 text-xs text-text-secondary">
                    Loading message history...
                  </div>
                ) : messages.length === 0 ? (
                  <div className="text-center py-12 text-xs text-text-secondary">
                    No messages in this thread yet. Send a message below to begin.
                  </div>
                ) : (
                  messages.map((msg) => {
                    const isMe = msg.senderId === currentUser?.id;
                    const isDeleted = !!msg.deletedAt;
                    const isDeleting = !!msg.isDeleting;
                    const isSendingMsg = msg.deliveryStatus === "SENDING";
                    const isFailedMsg = msg.deliveryStatus === "FAILED";

                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${
                          isMe ? "items-end" : "items-start"
                        }`}
                      >
                        <div
                          className={`group relative max-w-md rounded-2xl px-4 py-3 text-xs leading-relaxed shadow-xs transition-all duration-200 ${
                            isMe
                              ? isFailedMsg
                                ? "bg-red-700 text-white rounded-br-xs"
                                : "bg-green text-white rounded-br-xs"
                              : "bg-white border border-border-light text-text-primary rounded-bl-xs"
                          } ${isSendingMsg || isDeleting ? "opacity-80" : ""}`}
                        >
                          <p
                            className={`${
                              isMe ? "text-white" : "text-text-primary"
                            } ${
                              isDeleted || isDeleting ? "italic opacity-60" : ""
                            }`}
                          >
                            {isDeleting
                              ? "Deleting message..."
                              : isDeleted
                              ? "This message was deleted"
                              : msg.content}
                          </p>

                          <div
                            className={`mt-1.5 flex items-center justify-between gap-3 text-[10px] ${
                              isMe ? "text-white/75" : "text-text-muted"
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5">
                              {new Date(msg.createdAt).toLocaleTimeString(
                                "en-GB",
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                              {isMe && !isDeleted && (
                                <>
                                  {isDeleting ? (
                                    <span className="inline-flex items-center gap-1 text-white/85">
                                      <Loader2 className="w-3 h-3 animate-spin" />
                                      <span>Deleting...</span>
                                    </span>
                                  ) : isSendingMsg ? (
                                    <span className="inline-flex items-center gap-1 text-white/85">
                                      <Loader2 className="w-3 h-3 animate-spin" />
                                      <span>Sending...</span>
                                    </span>
                                  ) : isFailedMsg ? (
                                    <span className="inline-flex items-center gap-1 text-red-200 font-semibold">
                                      <AlertCircle className="w-3 h-3" />
                                      <span>Delivery failed</span>
                                    </span>
                                  ) : (
                                    <CheckCheck
                                      className="w-3.5 h-3.5 text-gold"
                                      aria-label="Delivered"
                                    />
                                  )}
                                </>
                              )}
                            </span>

                            {isMe &&
                              !isDeleted &&
                              !isDeleting &&
                              !isSendingMsg &&
                              !isFailedMsg && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteMessage(msg.id)}
                                  className="opacity-0 group-hover:opacity-100 text-white/75 hover:text-red-200 transition-opacity cursor-pointer"
                                  title="Delete message"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              )}
                          </div>

                          {/* Failed Delivery Recovery Controls */}
                          {isFailedMsg && (
                            <div className="mt-2 pt-2 border-t border-white/15 flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => handleRetryMessage(msg.id)}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/15 hover:bg-white/25 text-white text-[10px] font-bold transition-colors cursor-pointer"
                              >
                                <RotateCcw className="w-2.5 h-2.5" />
                                <span>Retry</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  handleDismissFailedMessage(msg.id)
                                }
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/80 text-[10px] font-semibold transition-colors cursor-pointer"
                              >
                                <X className="w-2.5 h-2.5" />
                                <span>Dismiss</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Message Composer */}
              <form
                onSubmit={handleSendMessage}
                className="p-4 bg-white border-t border-border-light flex items-center gap-3"
              >
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Write a message to your assigned consultant..."
                  className="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-border-light text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-green"
                />
                <button
                  type="submit"
                  disabled={!messageInput.trim()}
                  className="px-5 py-2.5 rounded-xl bg-green hover:bg-green-light text-white font-bold text-xs flex items-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

