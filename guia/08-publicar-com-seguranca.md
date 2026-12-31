# 8. Publicar com segurança

Sexta, 17h50. O agente diz que terminou, você manda publicar e fecha o computador. Sábado de manhã a oficina abre, a
agenda não carrega, e ninguém lembra como voltar para a versão de sexta.

Publicar não é difícil. Difícil é publicar sem caminho de volta.

## Antes

Use a lista [`antes-de-publicar.md`](../modelos/antes-de-publicar.md). Ela cabe numa página. Três itens merecem atenção:

**Leia o que vai subir.** Tudo, inclusive o que você não pediu. Procure senha, chave e dado de cliente. O que entra no
histórico do git continua lá mesmo depois de apagado. Se uma chave já subiu, troque a chave: apagar o arquivo não basta.

**Saiba voltar.** Escreva o comando ou o clique que traz a versão anterior, e quanto tempo leva. "Dá para voltar" sem
ter olhado é esperança.

**Cuidado com o banco.** O código volta num instante. O dado apagado, não. Separe em duas publicações: primeiro
acrescente a coluna nova, com o código aceitando as duas; só apague a antiga dias depois, com cópia feita.

## O que o agente não decide sozinho

Deixe combinado, no arquivo de instruções e nas permissões da ferramenta, o que sempre passa por você:

- publicar;
- apagar ou alterar dado de verdade;
- enviar mensagem a cliente;
- gastar dinheiro;
- mudar quem tem acesso.

Permissão vale mais que instrução. O agente que não tem a chave de produção não publica por engano.

## Durante

Publique uma coisa só, num horário em que você possa olhar. A pior hora é a última antes de sair.

## Depois

Abra o endereço público, no celular, e faça a ação principal: marque um horário. Confirme que a versão no ar é a nova.
Veja os registros de erro por alguns minutos.

Se quebrou, volte primeiro e investigue depois. Consertar com o site fora do ar é a hora em que mais se erra.

## Avise quem usa

A Marta não precisa saber o que foi publicado. Precisa saber o que mudou para ela:

> Marta, a partir de hoje dois clientes não conseguem mais marcar o mesmo horário. Você não precisa fazer nada.

A skill [`recado-para-o-cliente`](../skills/recado-para-o-cliente/SKILL.md) escreve esse recado a partir dos commits. Quem
envia é você.

## Faça agora

Escreva, agora, como você voltaria a versão que está no ar para a anterior. Se levar mais de cinco minutos para
descobrir, esse é o próximo trabalho.

[Anterior: a causa do defeito](07-a-causa-do-defeito.md) · [Sumário](README.md) · [Próximo: vários agentes sem bagunça](09-varios-agentes.md)
