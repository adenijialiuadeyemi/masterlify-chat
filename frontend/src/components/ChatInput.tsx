import { IoIosSend } from "react-icons/io";
import { authClient } from "../lib/auth-client";
import { useChatStore, type Message } from "../store/useChatStore";
import { useState } from "react";
import api from "../lib/axios";
import toast from "react-hot-toast";

export default function ChatInput() {
  const { data: session } = authClient.useSession();
  const { activeConversation, addMessage } = useChatStore();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!message.trim()) return;
    if (!activeConversation) return;
    if (!session?.user) return;

    setLoading(true);

    try {
      const conversationId = activeConversation.id;
      const { data } = await api.post<Message>("/messages", {
        conversationId,
        content: message.trim(),
      });

      if (
        useChatStore.getState().activeConversation?.id === conversationId
      ) {
        addMessage(data);
      }
      setMessage("");
    } catch (error) {
      console.error("Send message error:", error);
      toast.error("Could not send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };
  return (
    <div className="p-3">
      <div className="flex-1 flex items-center bg-gray-100/10 px-3 rounded-full">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={loading || !activeConversation}
          className="w-full text-sm p-3 border-none rounded-lg outline-none text-white placeholder-gray-400"
          placeholder="Write a message..."
        />
        <button
          disabled={loading || !activeConversation}
          onClick={handleSendMessage}
          className={`h-7 w-7 rounded-full bg-linear-to-r from-violet-500 to-indigo-500 cursor-pointer shrink-0 grid place-items-center ${loading ? "pointer-events-none opacity-50" : ""}`}
        >
          <IoIosSend className="text-white text-sm" />
        </button>
      </div>
    </div>
  );
}