import { useEffect, useRef } from "react";
import { assets } from "../assets/assets";
import { useChatStore, type Message } from "../store/useChatStore";
import api from "../lib/axios";
import { authClient } from "../lib/auth-client";
import LoadingScreen from "./loading/LoadingScreen";

import { useSocketStore } from "../store/useSocketStore";
import EmptyChat from "./EmptyChat";
import toast from "react-hot-toast";

export default function ChatWindow() {
  const { data: session } = authClient.useSession();
  const {
    setMessages,
    setMessagesLoading,
    addMessage,
    activeConversation,
    messages,
    isMessagesLoading,
  } = useChatStore();
  const { socket } = useSocketStore();
  const scrollToBottomRef = useRef<null | HTMLDivElement>(null)

  //fetch messages
  useEffect(() => {
    let cancelled = false;

    const fetchMessages = async () => {
      if (!activeConversation) return;

      setMessagesLoading(true);
      setMessages([]);
      try {
        const conversationId = activeConversation.id;
        const res = await api.get<{ messages: Message[] }>(
          `/messages/${conversationId}`,
        );
        if (cancelled) return;

        const fetchedMessages = res.data.messages;
        const liveMessages = useChatStore
          .getState()
          .messages.filter((message) => message.conversationId === conversationId);
        const messagesById = new Map(
          [...fetchedMessages, ...liveMessages].map((message) => [
            message.id,
            message,
          ]),
        );
        setMessages(
          [...messagesById.values()].sort(
            (left, right) =>
              new Date(left.createdAt).getTime() -
              new Date(right.createdAt).getTime(),
          ),
        );
      } catch (error) {
        if (!cancelled) {
          console.error("Fetch messages error:", error);
          toast.error("Could not load messages. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setMessagesLoading(false);
        }
      }
    };

    void fetchMessages();

    return () => {
      cancelled = true;
    };
  }, [activeConversation, setMessages, setMessagesLoading]);

  //join room
  useEffect(() => {
    if (!socket || !activeConversation) return;

    const conversationId = activeConversation.id;

    socket.emit("conversation:join", conversationId);

    return () => {
      socket.emit("conversation:leave", conversationId);
    };
  }, [socket, activeConversation]);

  //listen for new messages in realtime
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (message: Message) => {
      if (message.conversationId === activeConversation?.id) {
        addMessage(message);
      }
    };

    socket.on("message:new", handleNewMessage);

    return () => {
      socket.off("message:new", handleNewMessage);
    };
  }, [addMessage, socket, activeConversation]);

  //auto scroll
  useEffect(() => {
    scrollToBottomRef.current?.scrollIntoView({behavior:"smooth"});
  },[messages]);

  if (!activeConversation) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-300">
        Select a conversation to start chatting
      </div>
    );
  }
  return (
    <div className="flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6">
      {isMessagesLoading && <LoadingScreen />}
      {!isMessagesLoading && messages.length === 0 && <EmptyChat />}
      {!isMessagesLoading &&
        messages.map((message) => {
          const isMe = message.sender.id === session?.user.id;
          return (
            <div
              key={message.id}
              className={`flex items-center gap-2 justify-end ${isMe ? "" : "flex-row-reverse"}`}
            >
              <p
                className={`p-2 max-w-50 text-sm font-light rounded-2xl mb-8 break-all text-gray-100 ${isMe ? "bg-violet-500/50 text-white rounded-br-none" : "bg-gray-700/50 text-gray-100 rounded-bl-none"}`}
              >
                {message.content}
              </p>
              <div className="text-center text-xs">
                <img
                  className="h-7 w-7 rounded-full object-cover"
                  src={message.sender.image || assets.avatar}
                />
                <p className="mt-1 text-gray-500">
                  {new Date(message.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                  })}
                </p>
              </div>
            </div>
          );
        })}

        <div ref={scrollToBottomRef}/>
    </div>
  );
}