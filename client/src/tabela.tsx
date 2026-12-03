import type { Leitura } from "./tipos";

export function Tabela({ leituras }: { leituras: Leitura[] }) {
  if (leituras.length === 0) return <p>Nenhuma leitura cadastrada.</p>;

  return (
    <table>
      <thead>
        <tr><th>Cliente</th><th>Mês</th><th>Consumo (kWh)</th></tr>
      </thead>
      <tbody>
        {leituras.map((l) => (
          <tr key={l.id}><td>{l.cliente}</td><td>{l.mes}</td><td>{l.kwh}</td></tr>
        ))}
      </tbody>
    </table>
  );
}