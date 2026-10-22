import { Server as httpServer } from "http";
import { Server } from "socket.io";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth";

export let io: Server;

const onlineUsers = new Map<string, Set<string>>();

export function initSocket(server: httpServer) {
  io = new Server(server, {
    cors: {
      origin: process.env.ORIGIN,
      credentials: true,
    },
  });

  io.on("connection", async (socket) => {
    console.log("Socket connected", socket.id);
    let userId: string | undefined;

    socket.on("onlineUsers:request", () => {
      if (userId) {
        socket.emit("onlineUsers", Array.from(onlineUsers.keys()));
      }
    });

    try {
      const session = await auth.api.getSession({
        headers: fromNodeHeaders(socket.handshake.headers),
      });

      if (!session) {
        socket.disconnect();
        return;
      }

      const authenticatedUserId = session.user.id;
      userId = authenticatedUserId;

      const userSockets =
        onlineUsers.get(authenticatedUserId) ?? new Set<string>();
      userSockets.add(socket.id);
      onlineUsers.set(authenticatedUserId, userSockets);

      io.emit("onlineUsers", Array.from(onlineUsers.keys()));

      socket.on("disconnect", () => {
        const connectedSockets = onlineUsers.get(authenticatedUserId);
        connectedSockets?.delete(socket.id);

        if (connectedSockets?.size === 0) {
          onlineUsers.delete(authenticatedUserId);
          io.emit("onlineUsers", Array.from(onlineUsers.keys()));
        }
      });

      //joins a conversation room
      socket.on("conversation:join", (conversationId: string) => {
        socket.join(conversationId);
        console.log("User joined the room:", conversationId);
      });

      //leaves a conversation
      socket.on("conversation:leave", (conversationId: string) => {
        socket.leave(conversationId);
        console.log("User left the room:", conversationId);
      });
    } catch (error) {
      console.error("Socket auth error:", error);
      socket.disconnect();
    }
  });
}