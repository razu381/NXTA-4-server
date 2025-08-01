import express, { Application, Request, Response } from "express";
import bookRoutes from "./app/controllers/book.controller";
import { borrowRoutes } from "./app/controllers/borrow.controller";
var cors = require("cors");

const app: Application = express();
app.use(express.json());
app.use(cors());

app.use("/api/books", bookRoutes);
app.use("/api/borrow", borrowRoutes);

app.get("/", (req: Request, res: Response) => {
  res.send("Welcome from Dreamers Den Library!");
});

export default app;
