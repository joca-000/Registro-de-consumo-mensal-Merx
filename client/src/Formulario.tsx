import { useState } from "react";
import type { Leitura } from "./tipos";

type Props = { aoCadastrar: (leitura: Leitura) => void };

export function Formulario({ aoCadastrar }: Props) {
  const [cliente, setCliente] = useState("");
  const [mes, setMes] = useState("");
  const [kwh, setKwh] = useState("");
  const [erro, setErro] = useState("");

  async function enviar() {
    setErro("");
    const resposta = await fetch("/api/leituras", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cliente, mes, kwh: Number(kwh) }),
    });
    if (!resposta.ok) {
      setErro("Verifique os dados informados.");
      return;
    }
    aoCadastrar(await resposta.json());
    setCliente(""); setMes(""); setKwh("");
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); enviar(); }}>
      <input placeholder="Nome do cliente" value={cliente}
        onChange={(e) => setCliente(e.target.value)} required />
      <input type="month" value={mes}
        onChange={(e) => setMes(e.target.value)} required />
      <input type="number" placeholder="Consumo (kWh)" min="0.01" step="0.01" value={kwh}
        onChange={(e) => setKwh(e.target.value)} required />
      <button type="submit">Cadastrar</button>
      {erro && <p className="erro">{erro}</p>}
    </form>
  );
}