# Agente organizado

**Um método em português para trabalhar com agentes de código sem se perder, e 6 skills que fazem o agente seguir esse método.**

[![CI](https://github.com/luclopes/agente-organizado/actions/workflows/ci.yml/badge.svg)](https://github.com/luclopes/agente-organizado/actions/workflows/ci.yml)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green.svg)](LICENSE)

[English](README.en.md) · [Instalar](#instalar) · [As skills](#as-6-skills) · [O guia](guia/README.md) · [Contribuir](CONTRIBUTING.md)

O agente diz "pronto", e não está. Conserta três coisas de uma vez, e uma quarta quebra. No dia seguinte, a sessão nova
refaz o que já tinha falhado. Isso melhora com alguns combinados simples. Este repositório tem os combinados por escrito
e em forma de skill.

## Instalar

Um comando, para Claude Code, Codex, Cursor e outros agentes (usa o [skills](https://github.com/vercel-labs/skills) e
precisa do Node.js):

```bash
npx skills add luclopes/agente-organizado
```

Quer uma só? Acrescente `--skill pronto-com-prova`.

No Claude Code, também dá para instalar como plugin:

```
/plugin marketplace add luclopes/agente-organizado
/plugin install agente-organizado@agente-organizado
```

Sem instalar nada: copie a pasta da skill para a pasta de skills do seu agente.

Skill é texto que o seu agente obedece. Leia antes de instalar, a nossa e a de qualquer um.

## As 6 skills

| Skill | O que ela faz | Peça assim |
|---|---|---|
| [`pedido-redondo`](skills/pedido-redondo/SKILL.md) | Devolve o pedido com outras palavras e pergunta só o que muda o resultado | "Quero uma agenda para a oficina" |
| [`uma-pista-por-vez`](skills/uma-pista-por-vez/SKILL.md) | Procura a causa do defeito testando uma suposição de cada vez | "O horário aparece errado, descobre por quê" |
| [`pronto-com-prova`](skills/pronto-com-prova/SKILL.md) | Só diz "pronto" depois de rodar e ler; o resto vira "não verificado" | "Terminou? Posso publicar?" |
| [`nota-de-passagem`](skills/nota-de-passagem/SKILL.md) | Escreve a página que permite continuar amanhã, ou com outro agente | "Faz a nota para eu continuar amanhã" |
| [`recado-para-o-cliente`](skills/recado-para-o-cliente/SKILL.md) | Transforma commits numa mensagem que um leigo entende | "Avisa a cliente do que mudou" |
| [`formulario-brasileiro`](skills/formulario-brasileiro/SKILL.md) | Campos de CPF, CNPJ, CEP e telefone, com código testado | "Cria o cadastro com CNPJ e telefone" |

Os agentes escolhem a skill pela conversa. Se a sua não for usada, diga o nome dela no pedido.

## CNPJ com letras

Desde julho de 2026, inscrições novas de CNPJ podem ter letras. Código que espera 14 números recusa essas empresas, e
`replace(/\D/g, '')` apaga as letras sem avisar.

O [`campos-br.mjs`](skills/formulario-brasileiro/scripts/campos-br.mjs) segue a
[regra da Receita Federal](skills/formulario-brasileiro/references/regras-e-fontes.md), não tem dependências e serve
também sem agente nenhum: copie o arquivo.

```js
import { conferirCNPJ, conferirTelefone } from './campos-br.mjs';

conferirCNPJ('12.abc.345/01de-35');
// { ok: true, valor: '12ABC34501DE35', formatado: '12.ABC.345/01DE-35' }

conferirTelefone('(11) 8765-4321');
// { ok: false, motivo: 'nonoDigito', mensagem: 'Esse celular está sem o 9 na frente do número.' }
```

## O guia

Dez capítulos curtos, cada um com algo para fazer na hora. Se for ler três, leia
[como pedir](guia/01-como-pedir.md), [nota de passagem](guia/04-nota-de-passagem.md) e
[pronto com prova](guia/06-pronto-com-prova.md). O [sumário](guia/README.md) tem todos.

Os [modelos](modelos/README.md) de plano, nota de passagem e lista de publicação funcionam com ou sem agente.

## Limites

- Skill é instrução, e o agente pode não seguir. O que não pode acontecer nunca precisa de uma trava: teste, permissão,
  regra no banco.
- Não medimos quanto as skills melhoram o resultado. Teste no seu trabalho e conte o que viu.
- O `formulario-brasileiro` confere se o dado é bem formado. Não prova que ele existe nem de quem é.

## Contribuir

Veja o [CONTRIBUTING](CONTRIBUTING.md). Os testes só precisam do Node.js 22 ou mais novo: `npm test`.

## Licença

[MIT](LICENSE). Use, copie e adapte, inclusive em trabalho pago. Feito por [Lucas Lopes](https://github.com/luclopes).
