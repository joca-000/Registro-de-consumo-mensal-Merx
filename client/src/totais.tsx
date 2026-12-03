import type { Leitura } from "./tipos";

export function Totais({ leituras }: { leituras: Leitura[] }) {
  const totais = new Map<string, number>();
  for (const l of leituras) {
    totais.set(l.cliente, (totais.get(l.cliente) ?? 0) + l.kwh);
  }
  if (totais.size === 0) return null;

  return (
    <table>
      <thead><tr><th>Cliente</th><th>Total (kWh)</th></tr></thead>
      <tbody>
        {[...totais].map(([cliente, total]) => (
          <tr key={cliente}><td>{cliente}</td><td>{total.toFixed(2)}</td></tr>
        ))}
      </tbody>
    </table>
  );
}