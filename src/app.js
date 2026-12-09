import express from "express";
import "dotenv/config"
import cors from "cors";
import admRoutes from "./routes/admRoutes.js";
import agendamentoRoutes from "./routes/agendamentoRoutes.js";
import avaliacoesRoutes from "./routes/avaliacoesRoutes.js";
import galeriaRoutes from "./routes/galeriaRoutes.js";

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL.split(",").map(url => url.trim())
}));
app.use(express.json());
app.use("/api/admin", admRoutes);
app.use("/api/agendamento", agendamentoRoutes);
app.use("/api/avaliacoes", avaliacoesRoutes);
app.use("/api/galeria", galeriaRoutes);

export default app;