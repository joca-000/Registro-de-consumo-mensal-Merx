# Registro de Consumo Mensal de Energia (merX)

Aplicação web para cadastrar leituras de consumo de energia, listar as leituras
e exibir o consumo total por cliente.

## Tecnologias
- **Frontend:** React + TypeScript (Vite), na pasta `client/`
- **Backend:** Node.js 24 + Express + TypeScript, na pasta `server/`
- **Armazenamento:** arquivo JSON (`server/dados/leituras.json`), isolado em
  `repositorio.ts` para permitir a troca por um banco de dados

## Como rodar
Requer Node.js 24 ou superior.

Terminal 1:
cd server
npm install
npm run dev

Terminal 2:
cd client
npm install
npm run dev

Acesse http://localhost:5173

## Versionamento
- **Fluxo:** GitHub Flow (`main` + branches de trabalho). Escolhido por ser um
  projeto de um desenvolvedor com entregas curtas; num time maior, com releases
  agendadas, eu usaria o Git Flow com `develop`.
- **Branches:** `feature/`, `fix/`, `chore/` e `docs/`
- **Commits:** Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`)
- **Integração:** todo código entra na `main` por Pull Request, com merge commit
  para preservar os commits e deixar cada PR rastreável no histórico
