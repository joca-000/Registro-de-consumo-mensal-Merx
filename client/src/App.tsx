import { useState } from "react";
import { Formulario } from "./formulario";
import type { Leitura } from "./tipos";

function App() {
  const [leituras, setLeituras] = useState<Leitura[]>([]);

  return (
    <main>
      <h1>Registro de Consumo de Energia</h1>
      <Formulario aoCadastrar={(nova) => setLeituras([...leituras, nova])} />
      <p>{leituras.length} leitura(s) cadastrada(s)</p>
    </main>
  );
}

export default App