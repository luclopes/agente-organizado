# 10. Uma semana de exemplo

A Roda Livre é inventada, e esta semana também. Ela mostra os outros nove capítulos no mesmo trabalho.

O pedido da Marta, dona da oficina: "quero que a empresa que manda várias bicicletas consiga se cadastrar pelo site".

## Segunda: entender

Ana, que cuida do site, não manda o pedido direto para o agente. Escreve o [resultado, o limite e o fim](01-como-pedir.md)
e pede que ele devolva com as próprias palavras.

A devolução traz uma pergunta boa: "o CNPJ da empresa pode ter letras?". Pode: desde julho de 2026, inscrições novas
podem ter. O site guarda o CNPJ numa coluna de número.

Com isso, o [plano](02-plano-antes-de-codigo.md) muda. O passo 1 agora é a coluna.

> 1. Trocar a coluna do CNPJ para texto. Confiro: os cadastros antigos continuam com 14 caracteres.
> 2. Campo de CNPJ que aceita letras. Confiro: `12.ABC.345/01DE-35` passa.
> 3. Cadastro completo da empresa. Confiro: cadastro uma pelo celular.
>
> **Fica de fora:** buscar os dados da empresa pelo CNPJ.

## Terça: o passo que assusta

[Uma tarefa](03-uma-tarefa-por-vez.md): só a coluna. O agente avisa que 3 cadastros têm 13 caracteres, porque a coluna de
número comeu o zero da frente. Ana confere os três com a Marta antes de mudar qualquer um.

No meio, o agente nota que a página de contato está sem título. Vai para o `depois.md`.

No fim do dia, a [nota de passagem](04-nota-de-passagem.md):

> **Funciona:** a coluna é texto, na cópia de teste. Contei: nenhum cadastro com menos de 14.
>
> **Não verificado:** o relatório do contador, que lê essa coluna.
>
> **Próximo passo:** rodar o relatório com a cópia de teste.

## Quarta: o campo

Sessão nova. O agente lê a nota, confere a contagem e roda o relatório, que funciona. Só então começa o campo, com a
skill [`formulario-brasileiro`](../skills/formulario-brasileiro/SKILL.md).

Ele diz "pronto". Ana pede a [prova](06-pronto-com-prova.md). Ele cola um CNPJ com letras pelo celular, e o teclado que
abre é o de números: não dá para digitar o A. Os testes passavam, porque testavam a função, e não o campo.

## Quinta: o defeito

O cadastro às vezes salva a empresa duas vezes. O agente propõe três mudanças. Ana pede
[uma pista por vez](07-a-causa-do-defeito.md).

| Pista | Resultado |
|---|---|
| A tela envia duas vezes ao carregar | Caiu: enviou uma |
| Tocar duas vezes no botão envia duas | Confirmada: dois pedidos no registro |

Desligar o botão depois do primeiro toque resolve quase sempre. O conserto que resolve sempre fica no banco: um CNPJ, um
cadastro. Ela faz os dois.

"Um CNPJ, um cadastro" vai para o [arquivo de instruções](05-memoria.md), com o motivo.

## Sexta: publicar

De manhã, e não às 17h50. Ana passa pela [lista](08-publicar-com-seguranca.md), faz a cópia do banco, publica, abre o
site no celular e cadastra uma empresa de teste.

Enquanto isso, um [segundo agente](09-varios-agentes.md), numa pasta separada, põe o título na página de contato. Os dois
trabalhos não dividem arquivo.

O recado para a Marta, revisado pela Ana:

> Marta, as empresas já conseguem se cadastrar pelo site, inclusive as que têm CNPJ com letras. Os novos cadastros
> aparecem na sua lista de clientes. Você não precisa fazer nada.

## O que fez diferença

O agente escreveu quase todo o código. O que evitou os problemas foi uma pergunta na segunda, uma contagem na terça e um
celular na mão na quarta.

## Faça agora

Escolha **um** capítulo e use na sua próxima tarefa. Os dez de uma vez não duram até quarta.

[Anterior: vários agentes sem bagunça](09-varios-agentes.md) · [Sumário](README.md)
