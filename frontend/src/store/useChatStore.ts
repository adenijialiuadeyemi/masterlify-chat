import { create } from "zustand";

interface ChatStore {
 selectedUser:boolean,
 setSelectedUser:() => void
}

export const useChatStore = create<ChatStore>((set) => ({
  selectedUser:true,
  setSelectedUser: () => set({selectedUser:true})
}));