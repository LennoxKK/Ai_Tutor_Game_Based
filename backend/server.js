import express from "express";
import dotenv from "dotenv";
import cors from "cors";               
import gameRoutes from "./routes/game.routes.js";

dotenv.config();

const app = express();

app.use(cors());                       
app.use(express.json());

app.use("/api/game", gameRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Game backend running on port ${PORT}`);
});
