import { BsThreeDotsVertical } from "react-icons/bs";
import { useChatStore } from "../store/useChatStore";
import { useState } from "react";
import Logo from "./Logo";
import { IoSearch } from "react-icons/io5";
import ChatUser from "./ChatUser";
import { assets} from "../assets/assets";
import { useEditProfileStore } from "../store/useEditProfileStore";
import { useUsers } from "../custom-hooks/useUsers";
import LoadingUsers from "./loading/LoadingUsers";
import { authClient } from "../lib/auth-client";
import { useSocketForOnlineUsers } from "../custom-hooks/useOnlineUsers";


const LeftSidebar = () => {
  const { selectedUser } = useChatStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { open } = useEditProfileStore();
  const [searchQuery, setSearchQuery] = useState("");
  const { users, loading, error, retry } = useUsers(searchQuery);
  const { data: session } = authClient.useSession();
  const { onlineUsers } = useSocketForOnlineUsers(session?.user.id);
  const onlineSet = new Set(onlineUsers);


  return (
    <div
      className={`bg-[#8185B2]/10 h-full rounded-r-2xl overflow-y-scroll text-white ${selectedUser ? "max-md:hidden" : ""}`}
    >
      <div className="py-6 px-4">
        <div className="flex justify-between items-center">
          {/* logo */}
          <Logo />
          <div className="relative py-2">
            <BsThreeDotsVertical
              onClick={() => setDropdownOpen(!dropdownOpen)}
              size={20}
              className="text-gray-200 cursor-pointer"
            />

            {/* dropdown */}
            <div
              className={`absolute top-full right-0 z-20 w-32 p-5 rounded-md bg-[#282142] border border-gray-600 ${dropdownOpen ? "block" : "hidden"}`}
            >
              <button
                className="cursor-pointer text-sm"
                onClick={
                  () => {
                    open();
                    setDropdownOpen(false)
                  }
                }
              >
                Profile
              </button>
              <hr className="my-2 border-t border-gray-500" />
              <button
                className="cursor-pointer text-sm"
              >
                Logout
              </button>
            </div>


          </div>
        </div>

        {/* search input */}
        <div className="bg-[#282142]/50 rounded-full flex items-center gap-2 py-3 px-4 mt-5">
          <IoSearch />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent border-none text-white
                     text-sm outline-none placeholder-[#c8c8c8] flex-1"
            placeholder="Search for users..."
          />
        </div>
        {loading && <LoadingUsers />}

        {!loading && error && (
          <div className="mt-8 px-4 text-center text-gray-300">
            <p className="text-sm">Could not load users: {error}</p>
            <button
              type="button"
              onClick={retry}
              className="mt-3 text-sm text-purple-300 underline"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && users.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-16 text-center px-4 text-gray-400">
            <div className="w-16 h-16 rounded-full bg-[#2a2443] flex items-center justify-center mb-4">
              <IoSearch size={28} className="opacity-60" />
            </div>

            <div>
              <p className="text-sm font-medium text-gray-300">
                No users found
              </p>
              <p className="mt-1 text-xs opacity-70">
                No results for "{searchQuery}"
              </p>
            </div>
          </div>
        )}

        {!loading && users.length !== 0 && (
          <div className="py-4">
            {users.map((user) => {
              const online = onlineSet.has(user.id);
              //const activeUser = user.id === selectedUser?.id
              return (
                <ChatUser
                  name={user.name}
                  image={user.image || assets.avatar}
                  online={online}
                  key={user.id}
                 //onClick={() => handleStartConversation(user)}
                  //selected={activeUser}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default LeftSidebar