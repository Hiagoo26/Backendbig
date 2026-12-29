import { Router } from "express";
import { verificarToken } from "../middlewares/verificarToken.js";
import { cadastrarAgendamento, listarTodosAgendamentos, listarAgendamentosConcluidos, editarAgendamento, removerAgendamento, finalizarAgendamento, desfazerConclusao } from "../controllers/agendamentoControler.js";


const router = Router();

router.use(verificarToken);
//get
router.get("/concluidos", listarAgendamentosConcluidos);
router.get("/", listarTodosAgendamentos);

//post
router.post("/", cadastrarAgendamento);

//put
router.put("/:id", editarAgendamento);

//delete
router.delete("/:id", removerAgendamento);

//patch
router.patch("/:id/concluir", finalizarAgendamento);
router.patch("/:id/reabrir", desfazerConclusao);

export default router;