---
name: formulario-brasileiro
description: Cria e corrige campos de CPF, CNPJ (inclusive o CNPJ com letras, que existe desde julho de 2026), CEP e telefone em formulários, com código testado, teclado certo no celular e mensagem de erro que a pessoa entende. Use ao criar ou revisar cadastro, checkout, máscara, validação ou coluna de banco para esses dados, ou quando alguém disser "não aceita meu CNPJ", "não consigo colar o CPF", "máscara de telefone". Also use for Brazilian forms - CPF, CNPJ, CEP and phone validation.
license: MIT
---

# Formulário brasileiro

O erro mais comum aqui custa cliente: o campo recusa um dado certo. Na dúvida entre barrar e aceitar, aceite e
confira depois.

## Antes de escrever

1. Veja se o projeto já tem uma função ou biblioteca para isso. Se tem, corrija a que existe em vez de criar outra.
2. Procure onde o CNPJ é tratado como número: `\d{14}`, `replace(/\D/g, '')`, coluna numérica, `inputmode="numeric"`,
   `parseInt`, contrato de API, importação de planilha. Com letras, tudo isso quebra. O `replace(/\D/g, '')` é o pior:
   apaga as letras sem avisar.
3. Pergunte só o que muda o resultado: o campo aceita pessoa, empresa ou os dois? Telefone de outro país?

## O código

`scripts/campos-br.mjs` tem `conferirCPF`, `conferirCNPJ`, `conferirCEP` e `conferirTelefone`. Não usa dependência e
roda no navegador e no Node. Copie para o projeto, ou siga a mesma regra se a linguagem for outra.

```js
conferirCNPJ('12.abc.345/01de-35')
// { ok: true, valor: '12ABC34501DE35', formatado: '12.ABC.345/01DE-35' }
conferirTelefone('(11) 8765-4321')
// { ok: false, motivo: 'nonoDigito', mensagem: 'Esse celular está sem o 9 na frente do número.' }
```

Para conferir um valor no terminal: `node scripts/conferir.mjs cnpj "12.ABC.345/01DE-35"`.

Ao portar para outra linguagem, leia `references/regras-e-fontes.md` e leve junto os casos de lá.

## O campo na tela

| Dado | Atributos |
|---|---|
| CPF | `inputmode="numeric" autocomplete="off"` |
| CNPJ | `autocapitalize="characters" autocomplete="off" spellcheck="false"`, sem `inputmode="numeric"` |
| CEP | `inputmode="numeric" autocomplete="postal-code"` |
| Telefone | `type="tel" autocomplete="tel"` |

- **Nunca `type="number"`.** Ele come o zero da frente e põe setinhas no campo.
- **Colar tem de funcionar**, com ponto, com espaço, com `+55`. Um `maxlength` contado sem a pontuação corta o que foi colado.
- **Formate quando a pessoa sai do campo**, e não a cada tecla. Máscara durante a digitação faz o cursor pular e
  atrapalha quem corrige um número no meio.
- **Mostre o erro ao sair do campo ou ao enviar**, embaixo do campo, ligado a ele por `aria-describedby` e com
  `aria-invalid`. Ao enviar, leve o foco ao primeiro campo com erro.
- **O botão não pode fugir do clique.** Se a mensagem some quando o campo perde o foco, o botão sobe entre apertar e
  soltar, e o envio se perde. Evite com `preventDefault` no `mousedown` do botão, como no exemplo.
- **Diga o que fazer.** "CNPJ inválido" não ajuda. "Falta o DDD" ajuda.
- **CEP só preenche, nunca tranca.** Rua e bairro continuam editáveis, e o formulário anda mesmo se a busca falhar.

`assets/exemplo.html` tem os quatro campos prontos.

## No servidor e no banco

- Confira de novo no servidor. O que vem do navegador pode ter sido mudado.
- Grave como **texto**, sem pontuação: CPF com 11, CNPJ com 14 em maiúsculas, CEP com 8, telefone em E.164.
- Se já existe coluna numérica, a migração precisa devolver os zeros da esquerda. Mostre a contagem de linhas afetadas
  antes de rodar.
- CPF e telefone são dados pessoais: não escreva em log, em endereço de página nem em ferramenta de estatística.

## Antes de dizer que acabou

Rode estes casos no campo de verdade, e não só na função:

- [ ] `12.ABC.345/01DE-35` é aceito, digitado em minúsculas também.
- [ ] `12.345.678/0001-95` continua aceito.
- [ ] CPF colado com pontos e com espaço no fim é aceito.
- [ ] `(55) 99999-0000` não perde o DDD, e `+55 11 98765-4321` é aceito.
- [ ] Um dado errado mostra a mensagem no campo certo, e um CEP sem rua deixa digitar.

Conta certa não prova que o documento existe nem de quem é. Se o projeto precisa saber isso, diga que falta uma consulta.
