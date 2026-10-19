import { assets } from "../assets/assets";

interface ChatUserProps {
  name: string;
  avatar?: string;
  selected?: boolean;
  onClick?: () => void;
  online?:boolean
}

export default function ChatUser({
  name,
  avatar,
  selected,
  online,
  onClick,
}: ChatUserProps) {
  return (
    <div
      className={`p-3 rounded-lg cursor-pointer transition hover:bg-[#282142]/50 ${selected ? "bg-[#282142]/50" : ""}`}
      onClick={onClick}
    >
        <div className="flex items-center gap-3">
            <div className="relative">
                <img src={avatar || assets.avatar} alt={name} className="w-10 h-10 rounded-full object-cover"/>

                <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-zinc-900 ${online ? "bg-green-500" : "bg-zinc-500"}`}/>
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-medium text-white">
                    {name}
                </span>
                <span className="text-xs text-zinc-400">
                    {online ? "Online" : "Offline"}
                </span>
            </div>
        </div>
    </div>
  );
}