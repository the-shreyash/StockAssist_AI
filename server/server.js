import express from "express";
import cors from "cors";
import dotenv from "dotenv"
import stockRoutes from "./routes/stocks.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("ai trading platform backend running");
})

app.use("/api/stocks",stockRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`)
})
