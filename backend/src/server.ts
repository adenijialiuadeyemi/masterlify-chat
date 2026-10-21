import { toNodeHandler } from "better-auth/node";
import express, {Request, Response} from "express"
import { auth } from "./lib/auth";
import cors from "cors"
import ProfileRoutes from "./routes/profile.route"

const app = express();

const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: process.env.ORIGIN!,
    credentials: true,
    methods: ["POST", "GET", "PUT", "DELETE"],
  }),
);



//health check
app.get("/", (_req: Request, res: Response) => {
res.send("server is running fine");
});

app.all('/api/auth/*splat', toNodeHandler(auth));

app.use(express.json())

app.use("/api/profile", ProfileRoutes)


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});