import express from "express";
import connectDb from "./config/db.js";
import TodoRoutes from "./routes/todoRoutes.js"
import cors from "cors"
import userRoutes from "./routes/userRoutes.js";
import cookieParser from "cookie-parser";

const app = express();

let port = 4000;

connectDb();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(cors())
app.use(cookieParser())

// app.httpMethod("/url",handler)

// http://localhost:4000/api/todos
app.use("/api/todos",TodoRoutes)

app.use("/api/users",userRoutes)

app.listen(port, () => console.log("server started"));
