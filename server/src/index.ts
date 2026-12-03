import express from "express";
import { listarLeituras, salvarLeitura } from "./repositorio.ts";

const app = express();
app.use(express.json());

app.get("/api/saude", (req, res) => {
  res.json({ status: "ok" });
});

const PORTA = 3000;

app.get("/api/leituras", async (req, res) => {
  res.json(await listarLeituras());
});

app.post("/api/leituras", async (req, res) => {
  const { cliente, mes, kwh } = req.body;
  const valido =
    typeof cliente === "string" && cliente.trim() !== "" &&
    typeof mes === "string" && /^\d{4}-\d{2}$/.test(mes) &&
    typeof kwh === "number" && kwh > 0;

  if (!valido) {
    res.status(400).json({ erro: "Dados inválidos" });
    return;
  }
  const nova = await salvarLeitura({ cliente: cliente.trim(), mes, kwh });
  res.status(201).json(nova);
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});