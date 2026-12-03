import { readFile, writeFile, mkdir } from "node:fs/promises";

export type Leitura = { id: string; cliente: string; mes: string; kwh: number };

const PASTA = new URL("../dados/", import.meta.url);
const ARQUIVO = new URL("leituras.json", PASTA);

export async function listarLeituras(): Promise<Leitura[]> {
  try {
    return JSON.parse(await readFile(ARQUIVO, "utf8"));
  } catch {
    return []; 
  }
}

export async function salvarLeitura(dados: Omit<Leitura, "id">): Promise<Leitura> {
  const leituras = await listarLeituras();
  const nova: Leitura = { id: crypto.randomUUID(), ...dados };
  leituras.push(nova);
  await mkdir(PASTA, { recursive: true });
  await writeFile(ARQUIVO, JSON.stringify(leituras, null, 2));
  return nova;
}