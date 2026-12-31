# 5. Memória

Na segunda, você explica que na Roda Livre "box" é a vaga onde a bicicleta fica, e não uma caixa. Na terça, explica de
novo. Na quarta, o agente cria a tabela `caixas`.

Cada sessão começa do zero. O que precisa valer sempre tem de estar num arquivo que o agente lê ao começar.

## Onde fica

As ferramentas leem um arquivo de instruções na raiz do projeto. O Codex e o Cursor leem o `AGENTS.md`; o Claude Code
lê o `CLAUDE.md`. Se a equipe usa mais de uma, escreva tudo no `AGENTS.md` e deixe o `CLAUDE.md` com uma linha só,
`@AGENTS.md`, que manda ler o outro. Assim não há duas versões da mesma regra. Isso muda com o tempo: confira na
documentação da sua.

## O que entra

Uma linha merece lugar se o agente erraria sem ela. Costuma ser:

- **Como rodar e testar.** O comando exato.
- **Palavras da casa.** "Box é a vaga da bicicleta."
- **O que não se vê no código.** "Os preços vêm da planilha da Marta. Não calcule."
- **O que é proibido, e por quê.** "Não apague cliente, só desative: a nota fiscal aponta para ele."

O porquê importa. Com ele, o agente acerta também o caso que a regra não previu.

## O que não entra

- O que o código já mostra. "Usamos JavaScript" ele descobre sozinho.
- Conselho genérico, como "escreva código limpo".
- Senha e chave.
- O estado do trabalho de hoje. Isso é [nota de passagem](04-nota-de-passagem.md), e vence amanhã.

Memória demais atrapalha. Num arquivo de 600 linhas, a regra importante fica no meio das outras. Deixe curto o que é
lido sempre, e aponte o resto: "sobre notas fiscais, leia `docs/notas.md`".

## Regra, nota ou trava

| O que você quer guardar | Onde |
|---|---|
| Vale sempre | Arquivo de instruções |
| Vale para esta tarefa | Nota de passagem |
| Explica uma decisão | Um arquivo de decisões, com data e motivo |
| Não pode acontecer nunca | Uma trava: teste, permissão, regra no banco |

A última linha é a que mais se erra. Instrução é um pedido, e o agente pode esquecer. Se apagar cliente seria um
desastre, tire do usuário do banco a permissão de apagar.

## Quando apagar

Memória vencida é pior que falta de memória, porque o agente acredita nela. Quando ele fizer algo estranho, procure a
linha que mandou. Uma vez por mês, leia o arquivo e pergunte de cada regra: ainda é verdade? Alguém erraria sem ela?

Ponha data no que pode mudar: "o provedor de e-mail limita os envios por dia (conferido em 03/2026)".

## Faça agora

Abra o seu arquivo de instruções e apague três linhas. Depois acrescente uma: a última coisa que você precisou explicar
duas vezes.

[Anterior: nota de passagem](04-nota-de-passagem.md) · [Sumário](README.md) · [Próximo: pronto com prova](06-pronto-com-prova.md)
