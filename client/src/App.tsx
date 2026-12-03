import { useEffect, useState } from "react";
import { Formulario } from "./Formulario";
import type { Leitura } from "./tipos";
import { Tabela } from "./tabela";
import { Totais } from "./totais";

function App() {
  const [leituras, setLeituras] = useState<Leitura[]>([]);

  useEffect(() => {
  fetch("/api/leituras").then((r) => r.json()).then(setLeituras);
}, []);

  return (
    <main>
      <h1>Registro de Consumo de Energia</h1>
      <Formulario aoCadastrar={(nova) => setLeituras([...leituras, nova])} />
      <h2>Leituras</h2>
      <Tabela leituras={leituras} />

      <h2>Consumo total por cliente</h2>
      <Totais leituras={leituras} />
    </main>
  );
}

export default App