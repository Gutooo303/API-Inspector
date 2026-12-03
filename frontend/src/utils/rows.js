let sequencia = 0

/** Cria uma linha chave/valor com id estável para uso como `key` do React. */
export function novaLinha(chave = '', valor = '') {
  sequencia += 1
  return { id: `linha-${sequencia}`, chave, valor }
}

/** Converte linhas em objeto, ignorando as que têm chave vazia. */
export function linhasParaObjeto(linhas) {
  const objeto = {}
  for (const { chave, valor } of linhas) {
    const nome = chave.trim()
    if (nome) objeto[nome] = valor
  }
  return objeto
}
