import express from "express";
import admRoutes from "./routes/admRoutes.js";
import agendamentoRoutes from "./routes/agendamentoRoutes.js";
import avaliacoesRoutes from "./routes/avaliacoesRoutes.js";
import galeriaRoutes from "./routes/galeriaRoutes.js";

const app = express();

app.use(express.json());
app.use("/api/admin", admRoutes);
app.use("/api/agendamento", agendamentoRoutes);
app.use("/api/avaliacoes", avaliacoesRoutes);
app.use("/api/galeria", galeriaRoutes);

export default app;