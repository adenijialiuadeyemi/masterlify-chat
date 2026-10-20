import { toNodeHandler } from "better-auth/node";
import express, {Request, Response} from "express"
import { auth } from "./lib/auth";

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json())

//health check
app.get("/", (_req: Request, res: Response) => {
res.send("server is running fine");
});

app.all('/api/auth/*splat', toNodeHandler(auth));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});