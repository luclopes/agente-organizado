---
name: pronto-com-prova
description: Só deixa o agente dizer que algo está pronto, corrigido, testado ou no ar depois de rodar a conferência e ler a saída; o que não foi conferido aparece como "não verificado". Use antes de encerrar uma tarefa, de fazer commit, de publicar ou de responder "terminou?", "funcionou?", "já posso usar?". Also use before claiming that work is done, fixed or passing.
license: MIT
---

# Pronto com prova

Quem pediu o trabalho não vê o que você fez. Vê só o que você diz. Se "pronto" às vezes quer dizer "acho que sim",
a pessoa passa a conferir tudo sozinha, e o agente perde a utilidade.

## Antes de dizer "pronto"

1. **Escreva a frase que você quer dizer.** "O cliente consegue remarcar o horário."
2. **Pergunte o que a derrubaria.** Que comando ou gesto mostraria que ela é falsa? É esse que você roda.
3. **Rode agora, no código como ficou.** Teste que passou antes da última mudança não conta.
4. **Leia a saída inteira.** Código de saída, quantos testes rodaram, quantos foram pulados, avisos.
5. **Diga só o que a saída sustenta.** Se ela prova menos que a frase, encolha a frase.

## O que prova o quê

| Você quer dizer | Serve | Não serve |
|---|---|---|
| "Os testes passam" | A saída de agora, com a quantidade | "Deve passar", a rodada de ontem |
| "O defeito sumiu" | Repetir o passo que falhava e ver funcionar | O código mudou e parece certo |
| "O teste novo protege" | Desfazer o conserto, ver o teste falhar, refazer | O teste passou de primeira |
| "Compila" | O comando de compilar terminou com sucesso | O editor não mostra erro |
| "A tela está certa" | Abrir a tela, no celular e no computador | Ler o HTML |
| "Está no ar" | Abrir o endereço público e ver a versão nova | O painel mostrou "sucesso" |
| "Outro agente terminou" | Ver o que mudou e rodar você mesmo | O relatório dele |

Desconfie do resultado bom demais. Zero erros pode ser zero arquivos conferidos. Antes de comemorar, veja se a
conferência olhou para alguma coisa.

## Quando não der para conferir

Falta acesso, falta aparelho, custa dinheiro ou mexe em dado de verdade. Tudo bem: diga. Não troque por uma
conferência mais fácil sem avisar.

> **Não verificado:** o envio de e-mail. Não tenho a chave de teste. Para conferir, faça um cadastro e veja se a
> mensagem chega.

## Como contar

> **Funciona:** remarcar e cancelar horário. `npm test`: 22 passaram, 0 falharam, 0 pulados.
> **Não verificado:** horário de verão. Nenhum teste cobre.
> **Mudou:** `agenda.js` e `agenda.test.js`.

Se falhou, comece pela falha. "Quase pronto" esconde o que a pessoa mais precisa saber.

## Palavras que pedem uma pausa

"Deve funcionar", "provavelmente", "era só isso", "agora vai". Quando uma delas aparecer na sua resposta, falta rodar
alguma coisa. Rode, ou passe a frase para "não verificado".

Mudança que não faz nada rodar, como corrigir uma palavra num texto, pede só reler o texto. A prova tem o tamanho do
risco.
