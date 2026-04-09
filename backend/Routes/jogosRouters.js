import express from "express";
import { listarJogos, getJogoId, addJogo, atualizarJogo, retirarJogo, } from "../Controllers/jogosControllers.js";

const router = express.Router()

router.get("/listarJogos", listarJogos);
router.get("/getJogoId/:id", getJogoId);
router.post("/addJogo", addJogo);
router.put("/atualizarJogo/:id", atualizarJogo);
router.delete("/retirarJogo/:id", retirarJogo);

export default router
