# 7. A causa do defeito

O horário das 9h aparece como 12h. Você cola o erro, e o agente sugere: "deve ser o fuso". Ele subtrai três horas na
tela. Funciona. Na semana seguinte, o e-mail de lembrete sai com o horário errado, porque usava a mesma função e ninguém
subtraiu nada ali.

O conserto escondeu o defeito em um lugar. A causa continuou.

## Primeiro, repetir

Defeito que você não consegue repetir, você não consegue saber se consertou. Antes de qualquer ideia, peça o menor
passo a passo que faz acontecer:

> Não mude nada ainda. Me mostre como repetir o defeito, e em que ponto o horário deixa de estar certo.

A segunda parte faz quase todo o trabalho. O horário sai certo do celular? Chega certo ao servidor? Está certo no banco?
O defeito mora entre o último "sim" e o primeiro "não".

## Uma pista por vez

O agente é rápido em ter ideias, e aí mora o perigo: ele aplica quatro de uma vez. O erro some, e agora há três
mudanças inúteis no código e uma dúvida.

Peça que cada pista venha com um jeito de cair:

> **Pista:** o horário já é gravado errado.
>
> **Se for isso,** a linha no banco mostra 12h.
>
> **Resultado:** o banco mostra 9h. Caiu.

Pista que cai também é avanço, desde que alguém anote. Sem anotação, ela volta na próxima sessão com cara de ideia nova.

## Desfaça o que não era

Quando a pista cair, a mudança que a testava sai do código na hora. Senão, no fim você tem o conserto e mais cinco
restos de investigação que ninguém tem coragem de tirar.

## Causa ou sintoma?

Pergunte "por que isso aconteceu?" até chegar a algo que, consertado, impediria também os outros casos. Na oficina, a
função que escreve o horário usava o fuso do servidor, e não o da oficina. O conserto é dizer a ela qual fuso usar. A
tela e o e-mail acertam juntos, e a subtração sai.

Se o conserto é um "se for este caso, então", desconfie. Você pode estar tratando o sintoma.

## Quando nada funciona

Depois de três pistas caídas, o problema costuma ser uma certeza. "Esse arquivo com certeza está sendo usado." Está?
Escreva uma besteira nele e veja se quebra.

Uma sessão nova também ajuda, com a lista do que caiu e sem a sua teoria. Quem chega sem a conversa não herda a certeza.

## Faça agora

No próximo defeito, antes de aceitar o conserto, peça uma frase: "a causa era X, e sei disso porque Y". Se o Y for
"porque agora funciona", ainda não sabemos.

A skill [`uma-pista-por-vez`](../skills/uma-pista-por-vez/SKILL.md) conduz a investigação nessa ordem.

[Anterior: pronto com prova](06-pronto-com-prova.md) · [Sumário](README.md) · [Próximo: publicar com segurança](08-publicar-com-seguranca.md)
