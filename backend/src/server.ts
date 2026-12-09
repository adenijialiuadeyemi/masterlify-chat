import { toNodeHandler } from "better-auth/node";
import express, {Request, Response} from "express"
import { auth } from "./lib/auth";
import cors from "cors"
import ProfileRoutes from "./routes/profile.route"
import UsersRoutes from "./routes/users.route"
import ConversationRoutes from "./routes/conversation.route"
import MessageRoutes from "./routes/message.route"
import { createServer } from "node:http";
import { initSocket } from "./socket";
import path from "node:path";

const app = express();
const httpServer = createServer(app);

const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: process.env.ORIGIN!,
    credentials: true,
    methods: ["POST", "GET", "PUT", "DELETE"],
  }),
);



//health check
app.get("/api/health", (_req: Request, res: Response) => {
  res.send("server is running fine");
});

app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json())

app.use("/api/profile", ProfileRoutes)
app.use("/api/users/", UsersRoutes)
app.use("/api/conversations",ConversationRoutes);
app.use("/api/messages",MessageRoutes)

//init socket
initSocket(httpServer);

//production code
app.use(express.static(path.join(__dirname,"../../frontend/dist")));

app.get("*splat",(_,res) => {
  res.sendFile(path.resolve(__dirname,"../../frontend/dist/index.html"))
})

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});