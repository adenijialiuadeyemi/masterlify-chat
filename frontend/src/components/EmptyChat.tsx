import { useChatStore } from "../store/useChatStore"
import {HiOutlineChatBubbleLeftRight} from "react-icons/hi2"


export default function EmptyChat() {
    const {selectedUser} = useChatStore();
  return (
    <div className="flex-1 flex items-center justify-center px-4">
        <div className="bg-gray-800/60 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 text-center max-w-sm w-full shadow-lg">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-linear-to-r from-violet-500/20 to-indigo-500/20 flex items-center justify-center">
        <HiOutlineChatBubbleLeftRight className="text-2xl text-violet-400"/>
        </div>

        <h2 className="text-white font-medium text-base mb-2">
            No messages yet
        </h2>

        <p className="text-gray-400 text-sm leading-relaxed">
            Start a converation with {selectedUser?.name}
        </p>
        </div>
    </div>
  )
}