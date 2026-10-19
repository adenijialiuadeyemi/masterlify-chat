import express, {Request, Response} from "express"

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json())

//health check
app.get("/", (_req: Request, res: Response) => {
res.send("server is running fine");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});