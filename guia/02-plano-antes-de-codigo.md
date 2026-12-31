# 2. Plano antes de código

O lembrete por e-mail da Roda Livre parecia simples. O agente saiu escrevendo. Três horas depois havia um serviço de
envio, uma tabela nova e uma tela de configuração, e aí alguém perguntou: "e se o cliente remarcar?". O desenho não
previa. Metade foi embora.

Um plano de uma página teria trazido essa pergunta antes. Mudar uma linha de plano custa um minuto.

## O que o plano responde

- **O que vai mudar**, e para quem.
- **Como saber que acabou.**
- **O que fica de fora**, por escrito.
- **O que ainda não se sabe**, e quem responde.
- **Os passos**, cada um com o jeito de conferir.
- **O que pode dar errado**, e o que fazer se der.

O modelo está em [`plano.md`](../modelos/plano.md).

## Peça o plano sem o código

> Leia o projeto e escreva um plano no modelo `plano.md`. Não mude nenhum arquivo ainda. Se houver mais de um caminho,
> diga qual você recomenda e o que perco com ele.

Várias ferramentas têm um modo em que o agente lê e planeja sem poder alterar nada. Procure "plan mode" na documentação
da sua. Ele evita que o plano já venha com o código feito, quando fica difícil dizer não.

## Como ler um plano

Leia de trás para frente. Os riscos e as dúvidas mostram se o agente entendeu o problema. Um plano sem dúvida nenhuma
costuma ser um plano que não procurou.

Depois olhe os passos. "Implementar o backend" não é passo, porque não dá para conferir. "Gravar o lembrete ao marcar;
confiro lendo a linha no banco" é.

Por fim, corte. Procure o que ninguém pediu: a tela de configuração, o suporte a três provedores, a camada "para o
futuro". Tire agora, enquanto é uma linha.

## O passo que assusta vem primeiro

Se ninguém sabe se o provedor de e-mail aceita agendar envio, descubra isso no passo 1. Se deixar para o fim, você
descobre depois de construir tudo em volta.

## O plano muda

Quando um passo mostrar que o plano estava errado, atualize o arquivo antes de continuar. Plano que já não é verdade
engana a próxima sessão.

## Quando dispensar

Dispense quando você consegue dizer a mudança numa frase, ela cabe em poucos arquivos e desfazer é fácil. Faça plano
quando mexe em dado que já existe, em dinheiro, em acesso, ou quando não vai caber numa sessão.

## Faça agora

Pegue a maior tarefa da sua lista e peça o plano. Conte quantas linhas de "o que ainda não sei" só você pode responder.
Essas eram as que o agente ia adivinhar.

[Anterior: como pedir](01-como-pedir.md) · [Sumário](README.md) · [Próximo: uma tarefa por vez](03-uma-tarefa-por-vez.md)
