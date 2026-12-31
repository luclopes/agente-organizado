import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { conferirCEP, conferirCNPJ, conferirCPF, conferirTelefone, DDDS } from '../skills/formulario-brasileiro/scripts/campos-br.mjs';

const recusa = (resultado, motivo) => {
  assert.equal(resultado.ok, false);
  assert.equal(resultado.motivo, motivo);
  assert.ok(resultado.mensagem, `o motivo ${motivo} está sem mensagem`);
};

// Uma segunda conta, escrita de outro jeito (tabela de pesos fixa), para conferir a primeira.
const PESOS = {
  cpf: [[10, 9, 8, 7, 6, 5, 4, 3, 2], [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]],
  cnpj: [[5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2], [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]],
};
const ALFABETO = '0123456789.......ABCDEFGHIJKLMNOPQRSTUVWXYZ'; // a posição é o valor: A = 17
function comDigitos(base, tipo) {
  return PESOS[tipo].reduce((texto, pesos) => {
    const soma = pesos.reduce((total, peso, i) => total + peso * ALFABETO.indexOf(texto[i]), 0);
    return texto + (((soma * 10) % 11) % 10);
  }, base);
}
// Sorteio com semente fixa: se um caso falhar, ele se repete.
function sorteador(semente) {
  let estado = semente;
  return (n) => {
    estado = (Math.imul(estado, 1103515245) + 12345) >>> 0;
    return Math.floor((estado / 2 ** 32) * n);
  };
}

test('CPF: aceita com e sem pontuação, e com o que vem junto ao colar', () => {
  for (const texto of ['12345678909', '123.456.789-09', ' 123.456.789-09 ', '123 456 789 09', '123.456.789\u201109', '\u200b12345678909']) {
    assert.deepEqual(conferirCPF(texto), { ok: true, valor: '12345678909', formatado: '123.456.789-09' });
  }
});

test('CPF: recusa com o motivo certo', () => {
  for (const vazio of ['', '  ', null, undefined]) recusa(conferirCPF(vazio), 'vazio');
  recusa(conferirCPF('123.456.789-0a'), 'caractere');
  recusa(conferirCPF('1234567890'), 'tamanho');
  recusa(conferirCPF('123456789099'), 'tamanho');
  recusa(conferirCPF('111.111.111-11'), 'repetido');
  recusa(conferirCPF('123.456.789-00'), 'digito');
  recusa(conferirCPF('213.456.789-09'), 'digito');
});

test('CPF: bate com a segunda conta em 2000 sorteios', () => {
  const sortear = sorteador(1);
  for (let i = 0; i < 2000; i++) {
    const base = Array.from({ length: 9 }, () => sortear(10)).join('');
    if (/^(.)\1+$/.test(base)) continue;
    const certo = comDigitos(base, 'cpf');
    assert.equal(conferirCPF(certo).ok, true, certo);
    const errado = certo.slice(0, 10) + ((Number(certo[10]) + 1) % 10);
    recusa(conferirCPF(errado), 'digito');
  }
});

test('CNPJ: os exemplos da Receita Federal', () => {
  assert.deepEqual(conferirCNPJ('12.ABC.345/01DE-35'), { ok: true, valor: '12ABC34501DE35', formatado: '12.ABC.345/01DE-35' });
  for (const texto of ['12.345.678/0001-95', 'AA345678/000A-29', '12.345.678/000A-08']) assert.equal(conferirCNPJ(texto).ok, true, texto);
  // Este está no PDF da Receita, mas não fecha com a regra do próprio PDF. Ver references/regras-e-fontes.md.
  assert.notEqual(comDigitos('AA3456780003', 'cnpj'), 'AA345678000329');
  recusa(conferirCNPJ('AA345678/0003-29'), 'digito');
});

test('CNPJ: minúsculas viram maiúsculas', () => {
  assert.equal(conferirCNPJ('12abc34501de35').valor, '12ABC34501DE35');
});

test('CNPJ: recusa com o motivo certo', () => {
  recusa(conferirCNPJ(''), 'vazio');
  recusa(conferirCNPJ('12.ÁBC.345/01DE-35'), 'caractere');
  recusa(conferirCNPJ('12.ABC.345/01DE'), 'tamanho');
  recusa(conferirCNPJ('12.ABC.345/01DE-3A'), 'final');
  recusa(conferirCNPJ('00.000.000/0000-00'), 'repetido');
  recusa(conferirCNPJ('12.ABC.345/01DE-53'), 'digito');
  recusa(conferirCNPJ('12.ABC.345/O1DE-35'), 'digito'); // letra O no lugar do zero
});

test('CNPJ: bate com a segunda conta em 2000 sorteios com letras', () => {
  const sortear = sorteador(2);
  const letras = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let i = 0; i < 2000; i++) {
    const base = Array.from({ length: 12 }, () => letras[sortear(36)]).join('');
    const certo = comDigitos(base, 'cnpj');
    assert.equal(conferirCNPJ(certo).ok, true, certo);
    const errado = certo.slice(0, 13) + ((Number(certo[13]) + 1) % 10);
    recusa(conferirCNPJ(errado), 'digito');
  }
});

test('CEP', () => {
  assert.deepEqual(conferirCEP('01310100'), { ok: true, valor: '01310100', formatado: '01310-100' });
  assert.equal(conferirCEP(' 01310-100 ').valor, '01310100');
  recusa(conferirCEP(''), 'vazio');
  recusa(conferirCEP('0131O-100'), 'caractere');
  recusa(conferirCEP('1310-100'), 'tamanho');
  recusa(conferirCEP('00000-000'), 'repetido');
});

test('telefone: jeitos de escrever o mesmo celular', () => {
  for (const texto of ['11987654321', '(11) 98765-4321', '011 98765 4321', '+55 11 98765-4321', '55 11 98765-4321', '+55 (011) 98765-4321', '0055 11 98765-4321', '\u202a+55 11 98765\u20114321\u202c']) {
    assert.deepEqual(conferirTelefone(texto), { ok: true, valor: '+5511987654321', formatado: '(11) 98765-4321', tipo: 'movel', ddd: '11' }, texto);
  }
});

test('telefone: fixo, com ou sem o código do país', () => {
  assert.deepEqual(conferirTelefone('(11) 3456-7890'), { ok: true, valor: '+551134567890', formatado: '(11) 3456-7890', tipo: 'fixo', ddd: '11' });
  assert.equal(conferirTelefone('55 11 3456-7890').valor, '+551134567890');
  assert.equal(conferirTelefone('(11) 6456-7890').tipo, 'fixo');
});

test('telefone: o DDD 55 não é confundido com o código do Brasil', () => {
  assert.equal(conferirTelefone('(55) 99999-0000').valor, '+5555999990000');
  assert.equal(conferirTelefone('(55) 3222-0000').valor, '+555532220000');
  assert.equal(conferirTelefone('+55 55 99999-0000').valor, '+5555999990000');
});

test('telefone: recusa com o motivo certo', () => {
  recusa(conferirTelefone(''), 'vazio');
  recusa(conferirTelefone('não tenho'), 'caractere');
  recusa(conferirTelefone('+1 415 555 0100'), 'pais');
  recusa(conferirTelefone('98765-4321'), 'semDdd');
  recusa(conferirTelefone('3456-7890'), 'semDdd');
  recusa(conferirTelefone('119876543210'), 'tamanho');
  recusa(conferirTelefone('(20) 98765-4321'), 'ddd');
  recusa(conferirTelefone('(11) 8765-4321'), 'nonoDigito');
  recusa(conferirTelefone('0800 123 4567'), 'naoGeografico');
  recusa(conferirTelefone('(11) 38765-4321'), 'assinante');
  recusa(conferirTelefone('(11) 1456-7890'), 'assinante');
});

test('são 67 DDDs, e nenhum tem zero', () => {
  assert.equal(DDDS.size, 67);
  for (const ddd of DDDS) assert.match(ddd, /^[1-9]{2}$/);
});

test('o comando do terminal avisa pelo código de saída', () => {
  const script = fileURLToPath(new URL('../skills/formulario-brasileiro/scripts/conferir.mjs', import.meta.url));
  const rodar = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
  const certo = rodar('cnpj', '12.ABC.345/01DE-35');
  assert.equal(certo.status, 0);
  assert.equal(JSON.parse(certo.stdout).valor, '12ABC34501DE35');
  assert.equal(rodar('cpf', '111.111.111-11').status, 1);
  assert.equal(rodar('rg', '1').status, 2);
  assert.equal(rodar('cpf').status, 2);
});
