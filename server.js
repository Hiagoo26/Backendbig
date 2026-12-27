import "dotenv/config";
import app from "./src/app.js";
import pool from "./src/config/database.js"

const PORT = process.env.PORT;

pool.query("SELECT NOW()")
    .then(() => console.log("PostgreSQL conectado!"))
    .catch((error) => console.error(`Erro na conexão, ${error}`))

app.listen(PORT, "127.0.0.1", () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});