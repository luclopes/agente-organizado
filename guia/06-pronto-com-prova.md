# 6. Pronto com prova

"Pronto! O cancelamento está funcionando e todos os testes passam."

Você avisa a Marta. Ela clica em cancelar e nada acontece. O agente não mentiu: ele escreveu um código que parecia
certo, rodou os testes de antes, que não falavam de cancelamento, e descreveu o que esperava que acontecesse.

"Pronto" é uma afirmação. Peça a prova junto.

## O que conta como prova

Prova é algo que poderia ter dado errado e não deu, rodado **depois** da última mudança.

"Li o código e está certo" não é prova. "Cancelei o horário das 9h pelo celular, e ele voltou a aparecer como livre" é.

Repare que a prova tem o tamanho da frase. "Os testes passam" não prova que "o cancelamento funciona", a não ser que um
teste cancele de verdade.

## O teste do teste

Teste que nunca falhou não provou nada ainda. Peça:

> Desfaça o conserto, rode o teste e me mostre ele falhando. Depois refaça e mostre passando.

Se ele passa dos dois jeitos, está olhando para o lugar errado.

## Três jeitos de se enganar

**Zero que parece bom.** "0 erros" num comando que não achou nenhum arquivo. Veja quantos itens foram conferidos.

**Verde de ontem.** O teste passou, aí veio "só um ajuste". Depois do ajuste, a prova venceu.

**Painel no lugar do site.** O painel diz que publicou. O visitante ainda vê a versão velha. Abra o endereço.

## "Não verifiquei" é uma boa resposta

Às vezes não dá para conferir. O que estraga a confiança é não avisar. Combine o formato:

> **Funciona:** cancelar pelo site. Cancelei o das 9h e ele voltou a ficar livre.
>
> **Não verificado:** o e-mail de cancelamento. Falta a chave de teste.

Quando o agente disser "não verifiquei", agradeça e decida. Se você reclamar, ele aprende, naquela conversa, a esconder.

## Sua parte

Leia o que mudou antes de aceitar. Não precisa entender cada linha: procure arquivo que não tinha motivo para mudar,
teste apagado ou pulado, e erro engolido em silêncio. São jeitos de o vermelho virar verde sem conserto.

## Faça agora

Pegue a última coisa que o agente disse que estava pronta e pergunte: "o que você rodou, depois da última mudança, que
prova isso?".

A skill [`pronto-com-prova`](../skills/pronto-com-prova/SKILL.md) faz o agente se perguntar isso antes de responder.

[Anterior: memória](05-memoria.md) · [Sumário](README.md) · [Próximo: a causa do defeito](07-a-causa-do-defeito.md)
