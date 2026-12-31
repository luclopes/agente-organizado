---
name: recado-para-o-cliente
description: Transforma uma mudança técnica (commits, correção, publicação, queda do sistema) numa mensagem curta que um cliente leigo entende - o que mudou para ele, o que precisa fazer e o que ficou para depois. Use quando pedirem "avisa o cliente", "escreve a atualização da semana", "explica essa queda", ou para revisar uma mensagem cheia de termo técnico. Also use for client updates and incident messages for non-technical readers.
license: MIT
---

# Recado para o cliente

O cliente quer saber três coisas: mudou algo para mim? Preciso fazer algo? O que falta? O resto é assunto seu.

## Antes de escrever

1. **Junte o que aconteceu de verdade.** Leia os commits, a tarefa e os testes. Se não sabe se já está no ar, descubra.
2. **Separe pronto, no ar e prometido.** Para o cliente, "pronto" quer dizer "já posso usar".
3. **Descubra quem lê.** O dono da oficina, a pessoa do balcão e o contador querem coisas diferentes.

## A ordem

1. **O que mudou para ele**, na primeira frase. Se foi problema, diga se já passou.
2. **O que ele precisa fazer**, com o caminho exato. Se for nada, escreva "você não precisa fazer nada".
3. **O que ficou para depois**, com data só se alguém confirmou a data.
4. **Uma pergunta**, se houver, sozinha no fim.

## Traduza

| Em vez de | Escreva |
|---|---|
| "Refatoramos o módulo de agendamento" | Nada. Se ele não percebe, não entra |
| "Corrigimos uma race condition" | "Dois clientes conseguiam marcar o mesmo horário. Agora o segundo recebe um aviso" |
| "Deploy em produção realizado" | "Já está funcionando no seu site" |
| "Instabilidade no provedor" | "O site ficou fora do ar das 14h às 14h40" |
| "Melhorias de performance" | "A lista de clientes abre mais rápido", só se você mediu |

Teste de cada frase: o cliente conseguiria contar isso para um funcionário? Se não, reescreva.

## Quando algo deu errado

- Diga o que aconteceu, de quando até quando, quem foi afetado e como está agora.
- Se há dado, dinheiro ou pedido perdido, isso vem primeiro.
- Não culpe terceiro, não diminua, não prometa que nunca mais acontece. Diga o que você mudou para evitar.
- Se ainda não sabe a causa, escreva isso e diga quando volta a falar.

Vazamento de dado pessoal tem regra na lei. Não mande nada antes de falar com quem responde por isso na empresa.

## Exemplo

O que o agente recebeu: `fix: unique constraint em (box_id, inicio)`, `feat: e-mail de cancelamento`, `wip: relatório`.

> Oi, Marta! Duas novidades na agenda, que já estão funcionando:
>
> - Dois clientes não conseguem mais marcar o mesmo horário. O segundo vê um aviso e escolhe outro.
> - Quando alguém cancela, você recebe um e-mail.
>
> Você não precisa fazer nada. O relatório do mês ainda está sendo feito, e eu aviso quando der para usar.

## Antes de mandar

- [ ] Tudo que está como feito, está feito e no ar.
- [ ] Nenhuma data, número ou promessa que ninguém confirmou.
- [ ] Nenhuma senha, link interno, nome de outro cliente ou texto de erro.
- [ ] Cabe na tela do celular sem rolar muito.

**Entregue como rascunho.** Quem envia é a pessoa, a não ser que ela tenha pedido para você enviar esta mensagem.
