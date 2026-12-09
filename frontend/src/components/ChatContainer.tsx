import { IoLogoWechat } from "react-icons/io5";
import { useChatStore } from "../store/useChatStore";
import { RiArrowLeftLine } from "react-icons/ri";
import { assets } from "../assets/assets";
import ChatInput from "./ChatInput";
import ChatWindow from "./ChatWindow";
import LoadingScreen from "./loading/LoadingScreen";
import { useSocketForOnlineUsers } from "../custom-hooks/useOnlineUsers";
import { authClient } from "../lib/auth-client";

export default function ChatContainer() {
  const { data: session } = authClient.useSession();
  const { selectedUser, isConversationLoading, setSelectedUser } =
    useChatStore();
  const { onlineUsers } = useSocketForOnlineUsers(session?.user.id);

  const onlineSet = new Set(onlineUsers);
  const online = selectedUser ? onlineSet.has(selectedUser.id) : false;

  if (isConversationLoading) return <LoadingScreen />;
  if (selectedUser) {
    return (
      <div className="h-full overflow-scroll backdrop-blur-lg relative">
        {/* chat header */}
        <div className="flex items-center gap-3 py-3 mx-4 border-b border-stone-500">
          <RiArrowLeftLine
            size={20}
            className="cursor-pointer"
            onClick={() => setSelectedUser(null)}
          />
          <img
            src={selectedUser.image || assets.avatar}
            alt="avatar"
            className="w-8 h-8 rounded-full object-cover"
          />
          <p className="flex-1 flex items-center gap-2 text-lg text-white">
            {selectedUser.name}
            {online && (
              <span className="w-2 h-2 rounded-full bg-green-500 block" />
            )}
          </p>
        </div>

        {/* chat window */}
        <ChatWindow />

        {/* Chat input */}
        <ChatInput />
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden">
      <IoLogoWechat size={60} className="text-violet-700" />
      <p className="text-lg font-medium text-white">
        Select a user to start chatting
      </p>
    </div>
  );
}