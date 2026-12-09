import { Router } from "express";
import { getServerSession } from "../services/getSession.service";
import { prisma } from "../lib/prisma";
import { io } from "../socket";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const session = await getServerSession(req);

    if (!session?.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { content, conversationId } = req.body;

    if (
      typeof conversationId !== "string" ||
      typeof content !== "string" ||
      !content.trim()
    ) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        participants: true,
      },
    });

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    const isParticipant = conversation.participants.some(
      (user) => user.id === session.user.id,
    );

    if (!isParticipant) {
      return res.status(403).json({ message: "Forbidden" });
    }

    //create the message
    const message = await prisma.message.create({
      data: {
        content: content.trim(),
        conversationId,
        senderId: session.user.id,
      },
      include: {
        sender: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    });

    //emit the new message to the conversation room
    io.to(conversationId).emit("message:new", message);
    
    res.status(201).json(message);
  } catch (error) {
    console.error("Create message error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:conversationId", async (req, res) => {
  try {
    const session = await getServerSession(req);

    if (!session?.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const { conversationId } = req.params;

    const conversation = await prisma.conversation.findUnique({
      where: { id: conversationId },
      include: {
        participants: {
          select: {
            id: true,
          },
        },
      },
    });

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    //ensure user is participant
    const isParticipant = conversation.participants.some(
      (user) => user.id === session.user.id,
    );

    if (!isParticipant) {
      return res.status(403).json({ message: "Forbidden" });
    }

    //fetch the messages
    const messages = await prisma.message.findMany({
      where: { conversationId },
      orderBy: {
        createdAt: "asc",
      },
      include: {
        sender: {
          select: {
            id: true,
            image: true,
            name: true,
          },
        },
      },
    });

    return res.json({ messages });
  } catch (error) {
    console.error("Fetch messages error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;