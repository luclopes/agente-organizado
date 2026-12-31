#!/usr/bin/env node
/**
 * Confere cada skill contra a especificação aberta: https://agentskills.io/specification
 * O cabeçalho aqui é de uma linha por campo, para qualquer leitor de YAML entender igual.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const CAMPOS = new Set(['name', 'description', 'license', 'compatibility', 'allowed-tools']);

export function pastasDeSkill(raiz = RAIZ) {
  return readdirSync(join(raiz, 'skills'), { withFileTypes: true })
    .filter((item) => item.isDirectory())
    .map((item) => join(raiz, 'skills', item.name))
    .sort();
}

function lerCabecalho(texto) {
  const partes = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(texto);
  if (!partes) return null;
  const campos = new Map();
  const erros = [];
  for (const linha of partes[1].split('\n')) {
    const par = /^([a-z-]+): (.+)$/.exec(linha);
    if (!par) erros.push(`linha de cabeçalho fora do formato "campo: valor": ${linha}`);
    else if (!CAMPOS.has(par[1])) erros.push(`campo que a especificação não tem: ${par[1]}`);
    else if (campos.has(par[1])) erros.push(`campo repetido: ${par[1]}`);
    else if (/: | #|^["'[{>|*&!%@`]/.test(par[2])) erros.push(`${par[1]}: dois-pontos com espaço, " #" ou símbolo no começo confundem o YAML`);
    else campos.set(par[1], par[2]);
  }
  return { campos, erros, corpo: partes[2] };
}

export function conferir(pasta) {
  const arquivo = join(pasta, 'SKILL.md');
  if (!existsSync(arquivo)) return ['falta o SKILL.md'];
  const texto = readFileSync(arquivo, 'utf8').replaceAll('\r\n', '\n');
  const lido = lerCabecalho(texto);
  if (!lido) return ['o SKILL.md não começa com um cabeçalho entre ---'];

  const { campos, corpo } = lido;
  const erros = [...lido.erros];
  const nome = campos.get('name') ?? '';
  const descricao = campos.get('description') ?? '';
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(nome) || nome.length > 64) erros.push(`name inválido: "${nome}"`);
  if (nome !== basename(pasta)) erros.push('name diferente do nome da pasta');
  if (descricao.length < 1 || descricao.length > 1024) erros.push(`description com ${descricao.length} caracteres (de 1 a 1024)`);
  if (texto.split('\n').length > 500) erros.push('SKILL.md com mais de 500 linhas');
  for (const [, citado] of corpo.matchAll(/((?:scripts|references|assets)\/[\w./-]*\w)/g)) {
    if (!existsSync(join(pasta, citado))) erros.push(`cita ${citado}, que não existe`);
  }
  return erros;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const pastas = pastasDeSkill();
  let total = 0;
  for (const pasta of pastas) {
    for (const erro of conferir(pasta)) {
      total++;
      console.error(`${basename(pasta)}: ${erro}`);
    }
  }
  console.log(`${pastas.length} skills conferidas, ${total} erros`);
  process.exitCode = total || !pastas.length ? 1 : 0;
}
