import { Router } from "express";
import { cadastrarAvaliacao, listarAvaliacoes, listarAvaliacoesAleatorias } from "../controllers/avaliacoesControler.js";

const router = Router();

//get
router.get("/aleatorias", listarAvaliacoesAleatorias);
router.get("/", listarAvaliacoes);

//post
router.post("/", cadastrarAvaliacao);

export default router;