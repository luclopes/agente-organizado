# Regras e fontes

Consultadas em dezembro de 2026. Se alguma mudou, a fonte vale mais que este arquivo.

## CPF

- 11 números: 9 da base e 2 dígitos verificadores.
- Módulo 11, com pesos de 2 a 10 no primeiro dígito e de 2 a 11 no segundo, da direita para a esquerda.
  Resto 0 ou 1 dá dígito 0; nos outros casos, 11 menos o resto.
- Números todos iguais (`111.111.111-11`) passam na conta e não valem.
- O exemplo `123.456.789-09` é uma sequência que fecha a conta. Use em teste, nunca em cadastro de verdade.

## CNPJ

Fonte: [Receita Federal, perguntas e respostas sobre o CNPJ alfanumérico (PDF)](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/cnpj/cnpj-alfanumerico.pdf).
A base legal citada lá é a Instrução Normativa RFB 2.119/2022, alterada pela 2.229/2024.

- São 14 posições. As 12 primeiras aceitam de 0 a 9 e de A a Z maiúsculo; as 2 últimas são números (pergunta 2).
- As letras valem para inscrições novas, a partir de julho de 2026. Quem já tem CNPJ continua com o mesmo número
  (perguntas 4 e 6), e os dois formatos convivem (pergunta 7).
- Uma empresa antiga, só com números, pode abrir filial com letras: `12.345.678/000A-08` (pergunta 23).
- Uma inscrição nova ainda pode sair só com números (pergunta 27).
- `0001` não garante mais que é a matriz (pergunta 25). Não deduza isso do número.
- Dígito verificador (pergunta 14): cada caractere vale o código ASCII menos 48 (`0` = 0, `9` = 9, `A` = 17, `Z` = 42).
  Módulo 11, com pesos de 2 a 9 da direita para a esquerda, voltando a 2.

Exemplo da Receita: `12.ABC.345/01DE-35`. A primeira soma dá 459, resto 8, dígito 3. A segunda dá 424, resto 6, dígito 5.

Cuidado com o PDF: na pergunta 23, `AA345678/0003-29` não fecha com a regra da pergunta 14. O exemplo vizinho,
`AA345678/000A-29`, fecha. Não use o primeiro como caso de teste.

O PDF não diz o que fazer quando o resto é 0 ou 1. Usamos dígito 0, que é a regra do CNPJ só com números.

## CEP

Fonte: [Correios, Tudo sobre CEP](https://www.correios.com.br/enviar/precisa-de-ajuda/tudo-sobre-cep).

- 8 números, com hífen antes dos três últimos. Não tem dígito verificador: a conta não acha número trocado.
- Há cidades com um CEP só. A busca devolve a cidade sem a rua, então rua e bairro têm de aceitar digitação.
- Só uma busca diz se o CEP existe. Se ela falhar ou demorar, a pessoa precisa conseguir seguir digitando.

## Telefone

Fontes: [Anatel, Plano de Numeração Brasileiro](https://www.gov.br/anatel/pt-br/regulado/numeracao/plano-de-numeracao-brasileiro)
e o [Regulamento de Numeração, Resolução 749/2022](https://www.legisweb.com.br/legislacao/?id=428952) (artigos 11, 12, 15 e 18).

- País 55, DDD de 2 números, e o assinante: 8 números no fixo e 9 no celular.
- O fixo começa de 2 a 6 (artigo 11). Muito código por aí aceita só de 2 a 5.
- O celular tem 9 números. Os que se veem hoje começam com 9, mas o artigo 12 também reserva o 7 e o 8.
  Por isso o código aceita os três: recusar um número válido é pior que aceitar um estranho.
- 0300, 0303, 0500, 0800 e 0900 são códigos sem DDD (artigo 18). O 0800 serve para a empresa receber, não para
  achar um cliente.
- `55` é o código do Brasil e também o DDD de parte do Rio Grande do Sul. `(55) 99999-0000` tem 11 números e é DDD.
- Os 67 DDDs do código foram conferidos um a um na [BrasilAPI](https://brasilapi.com.br/docs), que não é fonte oficial.
- Grave em E.164: `+5511987654321`.
