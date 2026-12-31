# 9. Vários agentes sem bagunça

Se um agente ajuda, quatro ajudam mais? Você abre quatro janelas. Um mexe na agenda, outro no e-mail, um terceiro
"arruma os testes" e o último atualiza as bibliotecas. À tarde, dois mudaram o mesmo arquivo, os testes de um quebram
por culpa do outro, e você passa a noite juntando.

Vários agentes ajudam quando as tarefas não se encostam. Quando se encostam, um só termina antes.

## Quando vale a pena

- **Ler e pesquisar.** Três agentes procurando coisas diferentes não se atrapalham.
- **Partes separadas.** A página de contato e o relatório do mês não dividem arquivo.
- **Uma segunda opinião.** Quem escreveu o código defende o código. Um agente novo, sem a conversa, enxerga melhor.

Não vale quando a tarefa B depende de como a A vai ficar, nem quando você não terá tempo de conferir todas. O limite
costuma ser a sua atenção.

## As regras

**Uma pasta para cada um.** O `git worktree` dá a cada agente uma cópia do projeto, com o próprio ramo:

```sh
git worktree add ../roda-livre-email -b email
```

**Um dono por arquivo.** Escreva antes quem mexe em quê. Se dois precisam do mesmo arquivo, um espera.

**O combinado vem primeiro.** Se a tela e o servidor vão andar juntos, escreva antes o formato do que passa entre eles.
Depois os dois podem trabalhar.

**Uma pessoa junta.** Uma parte por vez, com os testes rodando a cada uma. Se juntar quatro e quebrar, você tem quatro
suspeitos.

## O recado para cada agente

Ele não sabe o que você conversou com os outros. O pedido precisa bastar sozinho:

> **Objetivo:** o cliente recebe um e-mail quando cancela.
>
> **Seus arquivos:** só a pasta `email/`. A agenda é de outro agente; se precisar mudar algo lá, pare e me diga o quê.
>
> **Já descartado:** agendar pelo provedor. O plano grátis não tem.
>
> **Entregue:** o que mudou, o que você rodou para provar, e o que não verificou.

## O relatório não é a prova

O agente que volta diz "tudo certo" com a mesma segurança, esteja certo ou não. Olhe o que mudou e rode você. E se pedir
uma revisão, entregue o código sem a sua opinião. "Acho que o problema é o fuso, confirma?" quase sempre volta
confirmado.

## Faça agora

Antes de abrir a segunda janela, escreva os arquivos que cada uma vai mudar. Se o mesmo nome aparecer nas duas listas,
faça uma depois da outra.

[Anterior: publicar com segurança](08-publicar-com-seguranca.md) · [Sumário](README.md) · [Próximo: uma semana de exemplo](10-uma-semana-de-exemplo.md)
