/**
 * Valida o texto de um body JSON.
 * Texto vazio é considerado válido (significa "sem body").
 */
export function validarJson(texto) {
  if (!texto || !texto.trim()) {
    return { valido: true, valor: null, vazio: true, erro: null }
  }
  try {
    return { valido: true, valor: JSON.parse(texto), vazio: false, erro: null }
  } catch (e) {
    return { valido: false, valor: null, vazio: false, erro: e.message }
  }
}
