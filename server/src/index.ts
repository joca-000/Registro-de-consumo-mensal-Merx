import express from "express";

const app = express();
app.use(express.json());

app.get("/api/saude", (req, res) => {
  res.json({ status: "ok" });
});

const PORTA = 3000;
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});