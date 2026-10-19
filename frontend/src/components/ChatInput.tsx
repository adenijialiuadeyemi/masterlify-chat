import { IoIosSend } from 'react-icons/io';

const ChatInput = () => {
    return (
    <div className="p-3">
      <div className="flex-1 flex items-center bg-gray-100/10 px-3 rounded-full">
        <input
          className="w-full text-sm p-3 border-none rounded-lg outline-none text-white placeholder-gray-400"
          placeholder="Write a message..."
        />
        <button
          className={`h-7 w-7 rounded-full bg-linear-to-r from-violet-500 to-indigo-500 cursor-pointer shrink-0 grid place-items-center`}
        >
          <IoIosSend className="text-white text-sm" />
        </button>
      </div>
    </div>
  );
}

export default ChatInput