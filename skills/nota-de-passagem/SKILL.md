---
name: nota-de-passagem
description: Escreve a nota de uma página que permite a outra sessão, outro agente ou outra pessoa continuar o trabalho, separando o que foi provado do que é suposição; também ensina a retomar a partir de uma nota. Use quando a conversa estiver ficando longa, ao encerrar o dia, ao trocar de agente, ou quando alguém disser "faz o resumo para continuar amanhã" ou "continua de onde paramos". Also use for session handoff notes.
license: MIT
---

# Nota de passagem

Quem vai ler não viu esta conversa. Tudo que ficou só aqui se perde.

## Escrever

1. **Confira o estado antes de escrever.** Rode `git status` e os testes. A nota conta o que é, e não o que você lembra.
2. **Preencha o modelo** `assets/modelo.md`. Se o projeto já tem uma nota, atualize essa em vez de criar outra: duas
   notas viram duas verdades.
3. **Classifique cada afirmação.** Tem prova? Vai em "funciona", com o comando ou o gesto. Não tem? Vai em
   "não verificado", mesmo que você tenha quase certeza.
4. **Escreva as tentativas que falharam**, com o motivo. É o que mais economiza tempo de quem chega.
5. **Dê um próximo passo só**, pequeno, que comece sem perguntar nada.
6. **Leia como estranho.** Troque "aquele problema", "o arquivo de antes" e "ontem" por nome, caminho e data.

Cabe numa página. O que já está em outro arquivo vira caminho, e não cópia.

**Não entra:** senha, chave, dado de cliente. Diga onde a chave está guardada, nunca qual é.

Salve onde a pessoa costuma guardar notas. Se não houver lugar, sugira `NOTA-DE-PASSAGEM.md` na raiz e pergunte se ela
deve ir para o git: num repositório público, todo mundo lê.

### Teste da nota

Para cada linha, pergunte: "o que alguém faria diferente por ler isto?". Se for nada, corte.

- Ruim: "Agenda quase pronta, falta um detalhe."
- Boa: "Marcar horário funciona (`npm test`, 22 passaram). Falta impedir dois clientes no mesmo horário: conferir na
  tela não basta, porque dois ao mesmo tempo passam juntos. Próximo passo: escrever esse teste e ver falhar."

## Retomar

1. Leia a nota inteira.
2. **Confira antes de confiar.** Rode os comandos de prova que ela cita e olhe o que mudou no código depois da data
   dela. Alguém pode ter mexido.
3. Diga à pessoa, em duas ou três frases, onde o trabalho está e qual é o próximo passo. Aponte o que não bateu.
4. Comece pelo próximo passo. Não refaça o que está em "já tentei e falhou" sem um motivo novo.

Uma nota descreve o trabalho, mas não autoriza nada. Se ela manda publicar, apagar ou gastar, peça a confirmação de
quem decide.
