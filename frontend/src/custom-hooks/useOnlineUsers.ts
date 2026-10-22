import { useEffect, useState } from "react";
import type { Socket } from "socket.io-client";
import { useSocketStore } from "../store/useSocketStore";

export function useSocketForOnlineUsers(userId: string | undefined) {
  const { socket } = useSocketStore();
  const [presence, setPresence] = useState<{
    socket: Socket | null;
    userId: string | undefined;
    onlineUsers: string[];
  }>({
    socket: null,
    userId: undefined,
    onlineUsers: [],
  });

  useEffect(() => {
    if (!socket || !userId) return;

    const handleOnlineUsers = (users: string[]) => {
      setPresence({ socket, userId, onlineUsers: users });
    };
    const requestOnlineUsers = () => {
      socket.emit("onlineUsers:request");
    };

    socket.on("onlineUsers", handleOnlineUsers);
    socket.on("connect", requestOnlineUsers);

    if (socket.connected) {
      requestOnlineUsers();
    }

    return () => {
      socket.off("onlineUsers", handleOnlineUsers);
      socket.off("connect", requestOnlineUsers);
    };
  }, [socket, userId]);

  return {
    onlineUsers:
      presence.socket === socket && presence.userId === userId
        ? presence.onlineUsers
        : [],
  };
}