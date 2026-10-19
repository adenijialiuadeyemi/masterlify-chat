import React from 'react'
import { assets, dummyMessages } from '../assets/assets'

const ChatWindow = () => {
  return (
     <div className="flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6">
        {dummyMessages.map((message) => {
          const isMe = message.senderId==="u1"
    return(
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
                  src={isMe ? assets.img1 : assets.img2}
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
    </div>
  )
}

export default ChatWindow