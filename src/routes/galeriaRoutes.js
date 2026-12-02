import { Router } from "express";
import { verificarToken } from "../middlewares/verificarToken.js";
import { receberImagem } from "../middlewares/upload.js";
import { listarImagensAleatorias, listarImagens, cadastrarImagem, removerImagem } from "../controllers/galeriaControler.js";

const router = Router();

//get
router.get("/aleatorias", listarImagensAleatorias);
router.get("/", listarImagens);

//post
router.post("/", verificarToken, receberImagem, cadastrarImagem);

//delete
router.delete("/:id", verificarToken, removerImagem);

export default router;