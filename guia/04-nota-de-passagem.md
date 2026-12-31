# 4. Nota de passagem

Você passou a tarde com o agente arrumando a agenda da oficina Roda Livre. Às seis, fecha o computador. Na manhã seguinte abre outra sessão e escreve: "continua de onde paramos".

O agente novo não sabe onde vocês pararam. Ele lê o código, imagina o resto e começa. Às dez você percebe que ele refez uma solução que já tinha falhado ontem.

A nota de passagem evita isso. É um texto de uma página que a sessão de hoje escreve para a de amanhã.

## O que entra

**O objetivo, em uma frase.** "O cliente da oficina escolhe um horário e não consegue marcar em cima de outro."

**O que já funciona, e como você sabe.** Escreva o comando ou o gesto que provou. "Marcar horário funciona" é opinião. "Marquei 9h duas vezes pelo celular; a segunda foi recusada" é prova.

**O que não foi verificado.** Essa parte quase todo mundo pula. Sem ela, a próxima sessão trata dúvida como fato.

**O que já foi tentado e falhou.** Uma linha por tentativa, com o motivo. Poupa a manhã de amanhã.

**O próximo passo.** Um só, pequeno, que dê para começar sem perguntar nada.

## Uma nota ruim

> Agenda quase pronta. Falta só um detalhe no horário. Testes ok.

Que detalhe? Quais testes? Quem lê vai ter de descobrir tudo outra vez.

## A mesma nota, boa

> **Objetivo:** o cliente marca horário e dois clientes não ficam no mesmo.
>
> **Funciona:** marcar, remarcar e cancelar. Rodei `npm test` às 17h40: 22 passaram.
>
> **Não verificado:** horário de verão. Nenhum teste cobre.
>
> **Já falhou:** conferir o horário na tela antes de gravar. Duas pessoas ao mesmo tempo passam pela conferência juntas. A trava tem de ficar no banco.
>
> **Próximo passo:** escrever o teste que marca o mesmo horário duas vezes ao mesmo tempo e ver falhar.

Tem oito linhas e o agente de amanhã começa pelo lugar certo.

## Quando escrever

Escreva antes de a conversa ficar longa demais, e não depois. Um bom sinal é terminar uma parte: passou o teste, escreve a nota. Se a sessão cair, você perde minutos.

## O que fica de fora

Senha, chave e dado de cliente nunca entram. A nota costuma ser copiada para chat e e-mail. Escreva onde a chave está guardada, não a chave.

Também não copie o que já está em outro arquivo. Aponte o caminho. Cópia envelhece, e o agente não sabe qual das duas vale.

## Como a outra sessão deve ler

Peça assim:

> Leia a nota de passagem. Antes de mexer em qualquer coisa, confira se o que ela diz que funciona ainda funciona. Depois me diga o próximo passo com as suas palavras.

A nota era verdade quando foi escrita. Outra pessoa pode ter mudado o projeto à noite.

## Faça agora

Pegue o modelo [`nota-de-passagem.md`](../modelos/nota-de-passagem.md) e preencha com a tarefa que você está fazendo hoje. Entregue a um agente numa sessão nova, sem explicar mais nada. O que ele perguntar é o que faltou na nota.

A skill [`nota-de-passagem`](../skills/nota-de-passagem/SKILL.md) escreve a nota por você e ensina o agente a ler uma.

[Anterior: uma tarefa por vez](03-uma-tarefa-por-vez.md) · [Sumário](README.md) · [Próximo: memória](05-memoria.md)
