---
name: uma-pista-por-vez
description: Encontra a causa de um defeito testando uma suposição de cada vez e anotando o que já foi descartado, antes de mexer no código. Use quando algo quebrou, o teste falha, o erro vai e volta, "funciona na minha máquina", ou quando um conserto já foi tentado e não resolveu. Also use for debugging, flaky tests and root cause analysis.
license: MIT
---

# Uma pista por vez

Mudar três coisas e ver o erro sumir não ensina qual delas resolveu. Pior: as outras duas ficam no código. Aqui se
procura a causa primeiro, e o conserto vem depois.

## 1. Faça acontecer de novo

- Leia a mensagem de erro inteira. A linha que importa costuma estar no meio.
- Ache o menor passo a passo que mostra o defeito, e anote.
- Se só acontece às vezes, conte: quantas em dez? Sem esse número, você não vai saber se melhorou.
- Se não consegue repetir, ainda não conserte. Ponha um registro no ponto suspeito e espere acontecer.

## 2. Aperte o cerco

Siga o dado do começo ao fim e ache o último lugar em que ele está certo. O defeito mora entre esse lugar e o próximo.

- Funcionava antes? Veja o que mudou desde então. `git bisect` acha a mudança sozinho.
- Funciona em outro lugar? Compare os dois: versão, configuração, dado, usuário.
- São vários sistemas em fila? Olhe o que entra e o que sai de cada um, antes de escolher um culpado.

## 3. Teste uma pista

Escreva antes de testar:

> **Pista:** o horário já é gravado errado.
> **Se for isso,** um horário marcado às 9h aparece no banco como 12h.
> **Teste:** marcar um e ler a linha no banco.

Pista boa pode dar errado. Se qualquer resultado combina com ela, ela não ajuda. Mude **uma** coisa por teste. Se a
pista cair, **desfaça** a mudança antes da próxima.

## 4. Anote o que caiu

| Pista | Teste | Resultado |
|---|---|---|
| Grava errado no banco | Li a linha gravada | Caiu: o banco tem 9h |
| A tela usa o fuso do servidor | Fixei o fuso da oficina | **Confirmada:** voltou a mostrar 9h |

A tabela evita andar em círculo, e é o que a próxima sessão vai precisar se esta acabar.

## 5. Conserte na causa

1. Escreva um teste que falha por causa do defeito.
2. Conserte onde o dado estraga, e não onde ele aparece estragado.
3. Veja o teste passar, e repita o passo a passo do começo.
4. Procure o mesmo erro em outros lugares do código.
5. Tire os registros que você colocou para investigar.

## Quando parar

Três pistas caíram, ou o conserto quebrou outra coisa? Pare de testar detalhes. Alguma certeza sua está errada.
Escreva o que você sabe com prova e o que só supõe, e confira as suposições. Se ainda assim não andar, mostre a tabela
para a pessoa e diga o que falta para continuar.

## Se o sistema está fora do ar

Primeiro faça voltar: desfaça a última publicação, se isso for seguro e a pessoa concordar. Guarde os registros antes.
Depois procure a causa, sem pressa. Diga que o sistema voltou, e que a causa continua aberta.
