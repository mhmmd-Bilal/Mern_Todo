import express from "express";
import connectDb from "./config/db.js";
import TodoRoutes from "./routes/todoRoutes.js"
import cors from "cors"

const app = express();

let port = 4000;

connectDb();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(cors())

// app.httpMethod("/url",handler)

// http://localhost:4000/api/todos
app.use("/api/todos",TodoRoutes)

app.listen(port, () => console.log("server started"));
