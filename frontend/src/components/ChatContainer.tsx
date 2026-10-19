import { IoLogoWechat } from "react-icons/io5";
import { assets } from "../assets/assets";
import { useChatStore } from "../store/useChatStore";
import { RiArrowLeftLine } from "react-icons/ri";
import ChatWindow from "./ChatWindow";
import ChatInput from "./ChatInput";

const ChatContainer = () => {
  const {selectedUser} = useChatStore();
  if (selectedUser) {
    return (
      <div className="h-full overflow-scroll backdrop-blur-lg relative">
        {/* chat header */}
        <div className="flex items-center gap-3 py-3 mx-4 border-b border-stone-500">
          <RiArrowLeftLine
            size={20}
            className="cursor-pointer"
          />
          <img
            src={assets.img1}
            alt="avatar"
            className="w-8 h-8 rounded-full object-cover"
          />
          <p className="flex-1 flex items-center gap-2 text-lg text-white">
            Sophia Brown
            <span className="w-2 h-2 rounded-full bg-green-500 block" />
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

export default ChatContainer