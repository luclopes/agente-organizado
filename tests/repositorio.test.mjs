// O que chega a quem usa: skills na especificação, links que abrem e modelos iguais nos dois lugares.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, relative } from 'node:path';
import test from 'node:test';
import { conferir, pastasDeSkill, RAIZ } from '../tools/conferir-skills.mjs';

const ler = (caminho) => readFileSync(join(RAIZ, caminho), 'utf8');
const markdowns = readdirSync(RAIZ, { recursive: true, withFileTypes: true })
  .filter((item) => item.isFile() && item.name.endsWith('.md'))
  .map((item) => join(item.parentPath, item.name))
  .filter((caminho) => !/[\\/](node_modules|\.git|dist)[\\/]/.test(caminho));

test('as 6 skills seguem a especificação', () => {
  const pastas = pastasDeSkill();
  assert.deepEqual(pastas.map((pasta) => basename(pasta)), [
    'formulario-brasileiro', 'nota-de-passagem', 'pedido-redondo', 'pronto-com-prova', 'recado-para-o-cliente', 'uma-pista-por-vez',
  ]);
  for (const pasta of pastas) assert.deepEqual(conferir(pasta), [], basename(pasta));
});

test('o verificador de skills pega erro', () => {
  const raiz = mkdtempSync(join(tmpdir(), 'agente-organizado-'));
  try {
    const casos = [
      ['sem-arquivo', null, /falta o SKILL/],
      ['sem-cabecalho', 'oi\n', /não começa com um cabeçalho/],
      ['nome-errado', '---\nname: Nome_Errado\ndescription: x\n---\n', /name inválido/],
      ['outra-pasta', '---\nname: outra\ndescription: x\n---\n', /diferente do nome da pasta/],
      ['sem-descricao', '---\nname: sem-descricao\n---\n', /description com 0/],
      ['descricao-longa', `---\nname: descricao-longa\ndescription: ${'x'.repeat(1025)}\n---\n`, /description com 1025/],
      ['yaml-ambiguo', '---\nname: yaml-ambiguo\ndescription: use assim: agora\n---\n', /confundem o YAML/],
      ['campo-estranho', '---\nname: campo-estranho\ndescription: x\nautor: y\n---\n', /especificação não tem/],
      ['cita-nada', '---\nname: cita-nada\ndescription: x\n---\nLeia `references/nada.md`.\n', /que não existe/],
    ];
    for (const [nome, texto, esperado] of casos) {
      const pasta = join(raiz, nome);
      mkdirSync(pasta);
      if (texto !== null) writeFileSync(join(pasta, 'SKILL.md'), texto);
      const erros = conferir(pasta);
      assert.ok(erros.some((erro) => esperado.test(erro)), `${nome}: ${JSON.stringify(erros)}`);
    }
  } finally {
    rmSync(raiz, { recursive: true });
  }
});

test('todo link para dentro do repositório abre', () => {
  let conferidos = 0;
  for (const arquivo of markdowns) {
    for (const [, alvo] of readFileSync(arquivo, 'utf8').matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(https?:|#|mailto:)/.test(alvo)) continue;
      conferidos++;
      const caminho = join(dirname(arquivo), decodeURI(alvo.split('#')[0]));
      assert.ok(existsSync(caminho), `${relative(RAIZ, arquivo)} aponta para ${alvo}`);
    }
  }
  assert.ok(conferidos > 40, `só ${conferidos} links conferidos`);
});

test('o modelo da skill é igual ao do guia', () => {
  assert.equal(ler('skills/nota-de-passagem/assets/modelo.md'), ler('modelos/nota-de-passagem.md'));
});

test('cada skill está nos dois README, e o plugin tem o mesmo nome na loja', () => {
  for (const pasta of pastasDeSkill()) {
    for (const leiame of ['README.md', 'README.en.md']) assert.ok(ler(leiame).includes(`skills/${basename(pasta)}`), `${leiame}: ${basename(pasta)}`);
  }
  const plugin = JSON.parse(ler('.claude-plugin/plugin.json'));
  const loja = JSON.parse(ler('.claude-plugin/marketplace.json'));
  assert.equal(plugin.name, loja.plugins[0].name);
  assert.equal(plugin.version, JSON.parse(ler('package.json')).version);
});
