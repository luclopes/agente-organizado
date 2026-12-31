# Como contribuir

Correção, exemplo melhor e relato de skill que falhou são muito bem-vindos. Não precisa saber programar para melhorar o
guia.

## Regra número 1: nada de verdade

Exemplos são inventados. Não cole CPF, CNPJ, telefone, chave, nome de cliente nem trecho de projeto fechado. Para os
exemplos, use a oficina Roda Livre.

## Rodar

Precisa do Node.js 22 ou mais novo. Não há nada para instalar.

```bash
npm test        # os testes
npm run lint    # as skills dentro da especificação aberta
```

## Mudar uma skill

1. Teste antes e depois, num agente, com o mesmo pedido. Conte no pull request o que mudou no comportamento dele.
2. A `description` decide quando o agente usa a skill. Diga o que ela faz e quando usar, com as palavras que as pessoas
   dizem.
3. Instrução que o agente já seguiria sozinho sai. Texto curto é mais obedecido.
4. Escreva o motivo da regra quando ele não for óbvio.

## Mudar o `formulario-brasileiro`

- Regra nova vem com o link da fonte em `references/regras-e-fontes.md` e com teste.
- Teste os dois lados: o dado certo que passa e o parecido que não passa.
- Sem dependência. O mesmo arquivo roda no navegador e no Node.

## Texto

Português do Brasil, frase curta, palavra comum. Se um número aparece, ele tem fonte. Não copie texto de outros
projetos.

## Conduta

Seja gentil, e critique o texto, não a pessoa.
