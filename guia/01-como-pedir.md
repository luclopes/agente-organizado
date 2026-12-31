# 1. Como pedir

"Faz uma agenda para a oficina."

O agente faz. Escolhe o banco, inventa uma tela de login, cria um calendário que ninguém pediu e entrega quarenta arquivos.
Nada ali está errado. Só não é o que a Roda Livre precisava, que era parar de marcar duas bicicletas às 9h.

O agente preenche o que você não disse. Pedir bem é decidir o que não pode ficar para ele adivinhar.

## As quatro partes

**O resultado, para quem usa.** "O cliente escolhe um horário livre pelo celular." Repare que não há técnica aqui.

**O limite.** O que não mexer, o que não instalar, o que fica para depois. "Sem login. Não mude a página inicial."

**Como saber que acabou.** Algo que se vê ou se roda. "Marco 9h duas vezes e a segunda é recusada."

**Onde olhar.** Os arquivos, o exemplo parecido, o erro copiado inteiro. O que você sabe e não conta, ele vai procurar
ou inventar.

## O mesmo pedido, de novo

> **Resultado:** o cliente da oficina escolhe um horário livre pelo celular e marca.
>
> **Limite:** sem login, só nome e telefone. Não mude a página inicial. Use o banco que já está no projeto.
>
> **Acaba quando:** marco 9h pelo celular, tento marcar 9h de novo, e a segunda é recusada com uma mensagem clara.
>
> **Onde olhar:** `servicos.js` já lista os serviços do mesmo jeito que quero listar os horários.
>
> Antes de começar, me diga com as suas palavras o que vai fazer e o que ficou em dúvida.

A última linha é barata e pega quase todo engano. Se a resposta vier diferente do que você imaginou, melhor agora.

## Diga o problema, e não só a solução

"Põe um botão de atualizar na agenda" pode ser o pedido errado. Se o problema é a lista não mostrar horário novo, talvez
ela deva se atualizar sozinha. Conte os dois: "a lista fica velha; pensei num botão, mas aceito ideia melhor".

## Quando ele errar

Não empilhe correções numa conversa que já se perdeu. Depois da segunda tentativa torta, pare e reescreva o pedido com
o que você aprendeu. Uma sessão nova com um pedido bom costuma sair mais barata que a décima emenda.

E quando ele acertar por um motivo que você sempre repete, esse motivo é uma regra. O lugar dela é a
[memória](05-memoria.md).

## Nem tudo precisa disso

"Troca o texto do botão para Marcar horário" já tem resultado, limite e fim. Mande assim.

## Faça agora

Pegue o próximo pedido que você ia mandar e escreva só a linha "acaba quando". Se não conseguir, o pedido ainda não está
pronto, e o agente também não saberia.

A skill [`pedido-redondo`](../skills/pedido-redondo/SKILL.md) faz o agente devolver o pedido e perguntar só o que muda o
resultado.

[Sumário](README.md) · [Próximo: plano antes de código](02-plano-antes-de-codigo.md)
