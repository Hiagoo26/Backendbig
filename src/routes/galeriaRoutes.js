import { Router } from "express";
import { verificarToken } from "../middlewares/verificarToken.js";
import { receberImagem } from "../middlewares/upload.js";
import { listarImagensAleatorias, listarImagens, cadastrarImagem, removerImagem } from "../controllers/galeriaControler.js";

const router = Router();

//get (públicas)
router.get("/aleatorias", listarImagensAleatorias);
router.get("/", listarImagens);

//post (adm)
router.post("/", verificarToken, cadastrarImagem);

//delete (adm)
router.delete("/:id", verificarToken, removerImagem);

export default router;