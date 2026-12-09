import { Server as httpServer } from "http";
import { Server } from "socket.io";
import { fromNodeHeaders } from "better-auth/node";
import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";

export let io: Server;

const onlineUsers = new Map<string, Set<string>>();

export function initSocket(server: httpServer) {
  io = new Server(server, {
    cors: {
      origin: process.env.ORIGIN,
      credentials: true,
    },
  });

  io.use(async (socket, next) => {
    try {
      const session = await auth.api.getSession({
        headers: fromNodeHeaders(socket.handshake.headers),
      });

      if (!session) {
        next(new Error("Unauthorized"));
        return;
      }

      socket.data.userId = session.user.id;
      next();
    } catch (error) {
      console.error("Socket auth error:", error);
      next(new Error("Socket authentication failed"));
    }
  });

  io.on("connection", (socket) => {
    console.log("Socket connected", socket.id);
    const userId = socket.data.userId as string;

    socket.on("onlineUsers:request", () => {
      socket.emit("onlineUsers", Array.from(onlineUsers.keys()));
    });

    const userSockets = onlineUsers.get(userId) ?? new Set<string>();
    userSockets.add(socket.id);
    onlineUsers.set(userId, userSockets);

    io.emit("onlineUsers", Array.from(onlineUsers.keys()));

    socket.on("disconnect", () => {
      const connectedSockets = onlineUsers.get(userId);
      connectedSockets?.delete(socket.id);

      if (connectedSockets?.size === 0) {
        onlineUsers.delete(userId);
        io.emit("onlineUsers", Array.from(onlineUsers.keys()));
      }
    });

    socket.on("conversation:join", async (conversationId: string) => {
      if (typeof conversationId !== "string" || !conversationId) return;

      socket.data.activeConversationId = conversationId;

      try {
        const conversation = await prisma.conversation.findFirst({
          where: {
            id: conversationId,
            participants: { some: { id: userId } },
          },
          select: { id: true },
        });

        if (
          conversation &&
          socket.data.activeConversationId === conversationId
        ) {
          await socket.join(conversationId);
        }
      } catch (error) {
        console.error("Conversation room join error:", error);
      }
    });

    socket.on("conversation:leave", (conversationId: string) => {
      if (socket.data.activeConversationId === conversationId) {
        socket.data.activeConversationId = undefined;
      }
      socket.leave(conversationId);
    });
  });
}