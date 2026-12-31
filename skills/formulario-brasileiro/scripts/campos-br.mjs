/**
 * CPF, CNPJ (só números ou com letras), CEP e telefone do Brasil.
 * Sem dependências. Roda no navegador e no Node.
 *
 * Toda função `conferir…` recebe o que a pessoa digitou ou colou e devolve:
 *   { ok: true,  valor, formatado, ... }   `valor` é o que se grava no banco, sempre como texto
 *   { ok: false, motivo, mensagem }        `mensagem` pode ir para a tela
 *
 * "ok" quer dizer que o número é bem formado. Não prova que ele existe nem de quem é.
 *
 * Fontes das regras: references/regras-e-fontes.md
 */

const MENSAGENS = {
  cpf: {
    vazio: 'Informe o CPF.',
    caractere: 'O CPF só tem números. Confira o que foi digitado.',
    tamanho: 'O CPF tem 11 números. Confira se falta ou sobra algum.',
    repetido: 'Esse CPF não existe. Confira os números.',
    digito: 'Algum número do CPF está trocado. Confira com o documento.',
  },
  cnpj: {
    vazio: 'Informe o CNPJ.',
    caractere: 'O CNPJ só tem letras sem acento e números. Confira o que foi digitado.',
    tamanho: 'O CNPJ tem 14 letras e números. Confira se falta ou sobra algum.',
    final: 'Os dois últimos caracteres do CNPJ são sempre números.',
    repetido: 'Esse CNPJ não existe. Confira os números.',
    digito: 'Algum caractere do CNPJ está trocado. Confira com o documento, inclusive a letra O e o número 0.',
  },
  cep: {
    vazio: 'Informe o CEP.',
    caractere: 'O CEP só tem números. Confira o que foi digitado.',
    tamanho: 'O CEP tem 8 números. Confira se falta ou sobra algum.',
    repetido: 'Esse CEP não existe. Confira os números.',
  },
  telefone: {
    vazio: 'Informe o telefone com DDD.',
    caractere: 'O telefone só tem números. Confira o que foi digitado.',
    pais: 'Este campo aceita só telefone do Brasil.',
    semDdd: 'Falta o DDD. Exemplo: (11) 98765-4321.',
    tamanho: 'O telefone tem DDD mais 8 ou 9 números. Confira se falta ou sobra algum.',
    ddd: 'Esse DDD não existe. Confira os dois primeiros números.',
    nonoDigito: 'Esse celular está sem o 9 na frente do número.',
    naoGeografico: 'Informe um telefone com DDD, e não um 0800 ou parecido.',
    assinante: 'Confira o número que vem depois do DDD.',
  },
};

const falha = (campo, motivo) => ({ ok: false, motivo, mensagem: MENSAGENS[campo][motivo] });

/** Tira espaço, ponto, hífen, barra e os caracteres invisíveis que vêm junto quando se cola. */
const SEPARADORES = /[\s.\-/\u2010-\u2015\u2212\u00ad\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g;
const limpar = (texto) => String(texto ?? '').replace(SEPARADORES, '');
const tudoIgual = (texto) => /^(.)\1+$/.test(texto);

/**
 * Módulo 11. Cada caractere vale o código ASCII menos 48: de 0 a 9 para os números e de 17 a 42 para A a Z.
 * Os pesos começam em 2, da direita para a esquerda, e voltam a 2 depois de `pesoMaximo`.
 */
function digitoModulo11(base, pesoMaximo) {
  let soma = 0;
  let peso = 2;
  for (let i = base.length - 1; i >= 0; i--) {
    soma += (base.charCodeAt(i) - 48) * peso;
    peso = peso === pesoMaximo ? 2 : peso + 1;
  }
  const resto = soma % 11;
  return resto < 2 ? '0' : String(11 - resto);
}

function doisDigitos(base, pesoMaximo) {
  const primeiro = digitoModulo11(base, pesoMaximo);
  return primeiro + digitoModulo11(base + primeiro, pesoMaximo);
}

export function conferirCPF(texto) {
  const valor = limpar(texto);
  if (!valor) return falha('cpf', 'vazio');
  if (!/^[0-9]+$/.test(valor)) return falha('cpf', 'caractere');
  if (valor.length !== 11) return falha('cpf', 'tamanho');
  if (tudoIgual(valor)) return falha('cpf', 'repetido');
  if (doisDigitos(valor.slice(0, 9), 11) !== valor.slice(9)) return falha('cpf', 'digito');
  return { ok: true, valor, formatado: valor.replace(/(...)(...)(...)(..)/, '$1.$2.$3-$4') };
}

export function conferirCNPJ(texto) {
  // Só a-z vira maiúscula: `toUpperCase` transformaria outras letras (ß em SS, ı em I) sem avisar.
  const valor = limpar(texto).replace(/[a-z]/g, (letra) => letra.toUpperCase());
  if (!valor) return falha('cnpj', 'vazio');
  if (!/^[0-9A-Z]+$/.test(valor)) return falha('cnpj', 'caractere');
  if (valor.length !== 14) return falha('cnpj', 'tamanho');
  if (!/[0-9]{2}$/.test(valor)) return falha('cnpj', 'final');
  if (tudoIgual(valor)) return falha('cnpj', 'repetido');
  if (doisDigitos(valor.slice(0, 12), 9) !== valor.slice(12)) return falha('cnpj', 'digito');
  return { ok: true, valor, formatado: valor.replace(/(..)(...)(...)(....)(..)/, '$1.$2.$3/$4-$5') };
}

export function conferirCEP(texto) {
  const valor = limpar(texto);
  if (!valor) return falha('cep', 'vazio');
  if (!/^[0-9]+$/.test(valor)) return falha('cep', 'caractere');
  if (valor.length !== 8) return falha('cep', 'tamanho');
  if (tudoIgual(valor)) return falha('cep', 'repetido');
  return { ok: true, valor, formatado: valor.replace(/(.{5})(...)/, '$1-$2') };
}

export const DDDS = new Set(
  ('11 12 13 14 15 16 17 18 19 21 22 24 27 28 31 32 33 34 35 37 38 41 42 43 44 45 46 47 48 49 51 53 54 55 ' +
    '61 62 63 64 65 66 67 68 69 71 73 74 75 77 79 81 82 83 84 85 86 87 88 89 91 92 93 94 95 96 97 98 99').split(' '),
);

/** Devolve o número nacional (DDD + assinante), sem o +55 e sem o 0 da frente, ou null se for de outro país. */
function parteNacional(numero) {
  let nacional = numero;
  if (numero.startsWith('+')) {
    if (!numero.startsWith('+55')) return null;
    nacional = numero.slice(3);
  } else if (numero.startsWith('00')) {
    if (!numero.startsWith('0055')) return null;
    nacional = numero.slice(4);
  } else if (numero.startsWith('55') && (numero.length === 12 || numero.length === 13)) {
    // 55 também é DDD: só é código do país quando sobra um número inteiro depois dele.
    nacional = numero.slice(2);
  }
  return nacional.replace(/^0/, '');
}

/** `valor` sai em E.164 (+5511987654321). `tipo` é "movel" ou "fixo". */
export function conferirTelefone(texto) {
  const numero = limpar(texto).replace(/[()]/g, '');
  if (!numero) return falha('telefone', 'vazio');
  if (!/^\+?[0-9]+$/.test(numero)) return falha('telefone', 'caractere');

  const nacional = parteNacional(numero);
  if (nacional === null) return falha('telefone', 'pais');
  if (/^(300|303|500|800|900)[0-9]{7}$/.test(nacional)) return falha('telefone', 'naoGeografico');
  if (nacional.length === 8 || nacional.length === 9) return falha('telefone', 'semDdd');
  if (nacional.length !== 10 && nacional.length !== 11) return falha('telefone', 'tamanho');

  const ddd = nacional.slice(0, 2);
  const assinante = nacional.slice(2);
  if (!DDDS.has(ddd)) return falha('telefone', 'ddd');

  const movel = assinante.length === 9;
  if (!movel && /^[789]/.test(assinante)) return falha('telefone', 'nonoDigito');
  if (movel ? !/^[789]/.test(assinante) : !/^[2-6]/.test(assinante)) return falha('telefone', 'assinante');

  return {
    ok: true,
    valor: `+55${nacional}`,
    formatado: `(${ddd}) ${assinante.slice(0, -4)}-${assinante.slice(-4)}`,
    tipo: movel ? 'movel' : 'fixo',
    ddd,
  };
}
