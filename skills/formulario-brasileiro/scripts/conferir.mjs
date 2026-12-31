#!/usr/bin/env node
// Uso: node conferir.mjs <cpf|cnpj|cep|telefone> "<o que a pessoa digitou>"
// Sai com 0 se estiver bem formado, 1 se não estiver e 2 se o comando estiver errado.
import { conferirCEP, conferirCNPJ, conferirCPF, conferirTelefone } from './campos-br.mjs';

const campos = { cpf: conferirCPF, cnpj: conferirCNPJ, cep: conferirCEP, telefone: conferirTelefone };
const [campo, ...resto] = process.argv.slice(2);

if (!Object.hasOwn(campos, campo ?? '') || resto.length === 0) {
  console.error('Uso: node conferir.mjs <cpf|cnpj|cep|telefone> "<o que a pessoa digitou>"');
  process.exitCode = 2;
} else {
  const resultado = campos[campo](resto.join(' '));
  console.log(JSON.stringify(resultado, null, 2));
  process.exitCode = resultado.ok ? 0 : 1;
}
